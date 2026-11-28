/**
 * CleanZone Insight Dashboard - Main JavaScript Application
 * 
 * This file contains the core functionality for the CleanZone Insight dashboard,
 * including data loading, processing, visualization, and user interaction handling.
 * 
 * Main components:
 * - Data validation and error handling utilities
 * - CSV data loading and processing
 * - Heatmap visualization using D3.js
 * - Historical charts using Chart.js
 * - Zone recommendation system
 * - User interface event handlers
 */

// Global variables for application state
let sensorData = [];          // Stores processed sensor data from CSV
let complaintData = [];       // Stores processed complaint data from CSV
let historicalChart = null;   // Chart.js instance for historical trends
let complaintChart = null;    // Chart.js instance for complaint charts
let selectedZone = null;      // Currently selected zone for analysis
let selectedHeatmapZone = null; // Currently selected zone for heatmap display
let selectedMetric = 'all';   // Selected metric filter for charts
let selectedPeriod = 'week';  // Selected time period for data display
let heatmapInstance = null;   // D3.js heatmap visualization instance
let currentWeekOffset = 0;    // Week navigation offset for heatmap
let startDate = null;         // Start date for data analysis
let totalWeeks = 0;           // Total number of weeks in dataset
let zones = [];               // Available zones configuration

// Global variables for satisfaction week navigation
let currentSatisfactionWeek = 0;     // Current week index for satisfaction metrics
let totalSatisfactionWeeks = 4;      // Total weeks of satisfaction data available

// Data validation and error handling utilities
const DataValidator = {
    // Validate sensor data object structure and required fields
    validateSensorData: (data) => {
        if (!data) return false;
        return data.zone_id !== undefined && 
               data.date && 
               data.time && 
               data.co2 !== undefined && data.co2 !== null &&
               data.spl !== undefined && data.spl !== null &&
               data.lux !== undefined && data.lux !== null;
    },
    
    // Validate complaint data object structure and required fields
    validateComplaintData: (data) => {
        if (!data) return false;
        return data.zone_id !== undefined && 
               data.date && 
               !isNaN(data.complaint_count);
    },
    
    // Safely parse number with fallback default value
    safeNumber: (value, defaultValue = 0) => {
        const num = parseFloat(value);
        return isNaN(num) ? defaultValue : num;
    },
    
    // Safely parse integer with fallback default value
    safeInteger: (value, defaultValue = 0) => {
        const num = parseInt(value);
        return isNaN(num) ? defaultValue : num;
    },
    
    // Check if array is valid and not empty
    isValidArray: (arr) => {
        return Array.isArray(arr) && arr.length > 0;
    },
    
    // Safely get date with error handling
    safeDate: (dateStr) => {
        try {
            const date = new Date(dateStr);
            return isNaN(date.getTime()) ? null : date;
        } catch (error) {
            console.warn('Invalid date:', dateStr);
            return null;
        }
    }
};

// Error display utilities
const ErrorHandler = {
    // Display no data message
    showNoDataMessage: (container, message = 'No data available') => {
        if (!container) return;
        container.innerHTML = `
            <div class="no-data-message">
                <div class="no-data-icon">📊</div>
                <h3>Data Currently Unavailable</h3>
                <p>${message}</p>
                <small>Please try again later or contact administrator</small>
            </div>
        `;
    },
    
    // Display loading state
    showLoadingState: (container, message = 'Loading...') => {
        if (!container) return;
        container.innerHTML = `
            <div class="loading-state">
                <div class="loading-spinner"></div>
                <p>${message}</p>
            </div>
        `;
    },
    
    // Display error state
    showErrorState: (container, error, retryCallback = null) => {
        if (!container) return;
        const retryButton = retryCallback ? 
            `<button class="retry-btn" onclick="${retryCallback}">Retry</button>` : '';
        container.innerHTML = `
            <div class="error-state">
                <div class="error-icon">⚠️</div>
                <h3>Loading Failed</h3>
                <p>${error.message || 'An unknown error occurred'}</p>
                ${retryButton}
            </div>
        `;
    },
    
    // Create empty data cell for missing data
    createEmptyCell: (message = 'No data') => {
        return {
            isEmpty: true,
            message: message,
            score: 0,
            co2: null,
            spl: null,
            lux: null
        };
    }
};

// Status configurations
const statusConfig = {
    empty: {
        name: 'Morning Hours',
        color: '#3b82f6',
        badge: '#dbeafe',
        recommendation: 'Pre-work hours - ideal for cleaning',
        priority: 'high'
    },
    'just-left': {
        name: 'Just Left',
        color: '#10b981',
        badge: '#d1fae5',
        recommendation: 'Recently vacated - ideal cleaning window',
        priority: 'high'
    },
    chatting: {
        name: 'Chatting',
        color: '#f59e0b',
        badge: '#fef3c7',
        recommendation: 'Light activity - quick cleaning possible',
        priority: 'medium'
    },
    resting: {
        name: 'Resting',
        color: '#f97316',
        badge: '#fed7aa',
        recommendation: 'Rest period - avoid disturbance',
        priority: 'low'
    },
    working: {
        name: 'Working',
        color: '#ef4444',
        badge: '#fee2e2',
        recommendation: 'Focused work - do not disturb',
        priority: 'low'
    },
    meeting: {
        name: 'Meeting',
        color: '#dc2626',
        badge: '#fecaca',
        recommendation: 'Meeting in progress - avoid area',
        priority: 'low'
    },
    evening: {
        name: 'Evening Hours',
        color: '#6366f1',
        badge: '#e0e7ff',
        recommendation: 'After hours - safe to clean',
        priority: 'high'
    },
    morning: {
        name: 'Morning Hours',
        color: '#3b82f6',
        badge: '#dbeafe',
        recommendation: 'Pre-work hours - ideal for cleaning',
        priority: 'high'
    },
    error: {
        name: 'Sensor Error',
        color: '#9ca3af',
        badge: '#f3f4f6',
        recommendation: 'Manual inspection required',
        priority: 'low'
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', async function() {
    console.log('Starting CleanZone Insight...');
    
    try {
        // Load sensor data
        const sensorResponse = await fetch('30.csv');
        if (!sensorResponse.ok) {
            throw new Error(`HTTP error! status: ${sensorResponse.status}`);
        }
        const sensorText = await sensorResponse.text();
        const sensorDataRaw = d3.csvParse(sensorText);
        console.log(`✅ Successfully loaded ${sensorDataRaw.length} sensor data points`);
        
        // Load complaint data
        const complaintResponse = await fetch('dirty_room_report.csv');
        if (!complaintResponse.ok) {
            throw new Error(`HTTP error! status: ${complaintResponse.status}`);
        }
        const complaintText = await complaintResponse.text();
        const complaintDataRaw = d3.csvParse(complaintText);
        console.log(`✅ Successfully loaded ${complaintDataRaw.length} complaint records`);
        
        // Process sensor data
        sensorData = sensorDataRaw.map(row => {
            try {
                // Validate necessary fields
                if (!row.date || !row.time || !row.zone_id) {
                    console.warn('Missing required fields in sensor data:', row);
                    return null;
                }
                
                // Ensure correct date format
                const dateParts = row.date.split('/');
                if (dateParts.length !== 3) {
                    console.warn('Invalid date format:', row.date);
                    return null;
                }
                const formattedDate = `${dateParts[0]}/${String(parseInt(dateParts[1])).padStart(2, '0')}/${String(parseInt(dateParts[2])).padStart(2, '0')}`;
                
                // Ensure correct time format
                const timeParts = row.time.split(':');
                if (timeParts.length < 2) {
                    console.warn('Invalid time format:', row.time);
                    return null;
                }
                const formattedTime = timeParts.map(part => part.padStart(2, '0')).join(':');
                
                const processedData = {
                    zone_id: DataValidator.safeInteger(row.zone_id),
                    date: formattedDate,
                    time: formattedTime,
                    pmv: DataValidator.safeNumber(row.pmv, null),
                    ppd: DataValidator.safeInteger(row.ppd, null),
                    lux: row.lux !== undefined && row.lux !== '' ? DataValidator.safeInteger(row.lux, 0) : null,
                    spl: row.spl !== undefined && row.spl !== '' ? DataValidator.safeInteger(row.spl, 0) : null,
                    co2: row.co2 !== undefined && row.co2 !== '' ? DataValidator.safeInteger(row.co2, 0) : null
                };
                
                // Validate processed data meets all requirements
                if (!DataValidator.validateSensorData(processedData)) {
                    console.warn('Processed sensor data failed validation:', processedData);
                    return null;
                }
                
                return processedData;
            } catch (error) {
                console.error('Error processing sensor data row:', error, row);
                return null;
            }
        }).filter(d => d !== null);

        // Process and validate complaint data from CSV
        complaintData = complaintDataRaw.map(row => {
            try {
                // Validate required fields exist
                if (!row.date || !row.zone_id) {
                    console.warn('Missing required fields in complaint data:', row);
                    return null;
                }
                
                // Ensure correct date format (MM/DD/YYYY)
                const dateParts = row.date.split('/');
                if (dateParts.length !== 3) {
                    console.warn('Invalid date format:', row.date);
                    return null;
                }
                const formattedDate = `${dateParts[0]}/${String(parseInt(dateParts[1])).padStart(2, '0')}/${String(parseInt(dateParts[2])).padStart(2, '0')}`;
                
                // Create processed complaint data object
                const processedData = {
                    date: formattedDate,
                    zone_id: DataValidator.safeInteger(row.zone_id),
                    complaint_count: DataValidator.safeInteger(row.complaint_count, 0)
                };
                
                // Validate processed data meets all requirements
                if (!DataValidator.validateComplaintData(processedData)) {
                    console.warn('Processed complaint data failed validation:', processedData);
                    return null;
                }
                
                return processedData;
            } catch (error) {
                console.error('Error processing complaint data row:', error, row);
                return null;
            }
        }).filter(d => d !== null);

        console.log('Data processing completed:', {
            sensorDataCount: sensorData.length,
            complaintDataCount: complaintData.length,
            sampleSensor: sensorData[0],
            sampleComplaint: complaintData[0]
        });

        // Validate data integrity before proceeding
        if (!DataValidator.isValidArray(sensorData)) {
            throw new Error('Sensor data loading failed or is empty');
        }
        
        if (!DataValidator.isValidArray(complaintData)) {
            console.warn('Complaint data is empty, some features may be limited');
        }

        // Extract all unique zone IDs from sensor data and sort them
        const zoneIds = [...new Set(sensorData.map(d => d.zone_id))].sort((a, b) => a - b);
        console.log('Available zones:', zoneIds);
        
        if (zoneIds.length === 0) {
            throw new Error('No valid zone data found');
        }
        
        // Create zones configuration array with ID and name mapping
        zones = zoneIds.map(id => ({
            id: id,
            name: getZoneName(id)
        }));
        
        // Set default selected zones for initial display
        if (zones.length > 0) {
            selectedZone = null;
            selectedHeatmapZone = zones[0].id;
        }
        
        // Initialize user interface components
        await initializeUI();
        updateDateTime();
        setInterval(updateDateTime, 1000);
        
    } catch (error) {
        console.error('Error loading data:', error);
        // Display detailed error information to user
        const errorContainer = document.createElement('div');
        errorContainer.className = 'error-message';
        errorContainer.innerHTML = `
            <div class="error-state">
                <div class="error-icon">⚠️</div>
                <h3>System Initialization Failed</h3>
                <p><strong>Error Details:</strong>${error.message}</p>
                <div class="error-actions">
                    <button class="retry-btn" onclick="location.reload()">Reload</button>
                    <button class="contact-btn" onclick="alert('Please contact technical support')">Contact Support</button>
                </div>
                <details class="error-details">
                    <summary>Technical Details</summary>
                    <pre>${error.stack || error.toString()}</pre>
                </details>
            </div>
        `;
        document.body.appendChild(errorContainer);
    }
});

/**
 * Get filtered historical data based on selected period
 * Input: Uses global selectedPeriod and selectedZone variables
 * Output: Object containing arrays of labels, co2, spl, complaints, and suitability data
 * Impact: Provides data for historical charts and trend analysis
 * 
 * Since we are using historical data, but in order to simulate real-time intelligent recommendation effects in the display, I added a time-based matching mechanism to Smart Cleaning Recommendations: the system automatically maps the current real-time time to the same time point in the historical data set. For example, when a user views June 1, 2025, at 6:30 PM, the system will retrieve environmental data from September 1, 2019, at 6:30 PM for display, thereby achieving a “real-time” perception.
 */


function getFilteredHistoricalData() {
    try {
        if (!DataValidator.isValidArray(sensorData)) {
            console.error('Sensor data not loaded or invalid');
            return {
                labels: [],
                co2: [],
                spl: [],
                complaints: [],
                suitability: [],
                hasError: true,
                errorMessage: 'Sensor data not available'
            };
        }

        if (!DataValidator.isValidArray(complaintData)) {
            console.warn('Complaint data not available, will use default values');
        }

        // Get latest date and ensure consistent date formatting
        const formatDate = (dateStr) => {
            const date = DataValidator.safeDate(dateStr);
            return date ? date.toISOString().split('T')[0] : null;
        };

        // Get and format all dates, filtering out invalid ones
        const sensorDates = sensorData
            .map(d => formatDate(d.date))
            .filter(date => date !== null);
            
        const complaintDates = DataValidator.isValidArray(complaintData) ? 
            complaintData.map(d => formatDate(d.date)).filter(date => date !== null) : [];

        const dates = [...new Set([...sensorDates, ...complaintDates])].sort();

        if (dates.length === 0) {
            console.error('No valid date data found');
            return {
                labels: [],
                co2: [],
                spl: [],
                complaints: [],
                suitability: [],
                hasError: true,
                errorMessage: 'No valid date data found'
            };
        }

        console.log('All available dates:', dates);
        
        // Calculate date range based on selected period
        const now = new Date(dates[dates.length - 1]);
        const periodStartDate = new Date(now);
        
        if (selectedPeriod === 'week') {
            periodStartDate.setDate(now.getDate() - 7);
        } else {
            periodStartDate.setDate(now.getDate() - 30);
        }

        // Create all dates within the selected range
        const dateRange = [];
        const currentDate = new Date(periodStartDate);
        while (currentDate <= now) {
            dateRange.push(formatDate(currentDate));
            currentDate.setDate(currentDate.getDate() + 1);
        }

        console.log('Date range:', dateRange);

        // Group data by date and calculate averages
        const dailyData = {};
        
        // Initialize data structure for all dates in range
        dateRange.forEach(date => {
            if (date) {
                dailyData[date] = {
                    co2: [],
                    spl: [],
                    complaints: 0,
                    count: 0
                };
            }
        });

        // Process sensor data for selected zone
        sensorData.forEach(d => {
            try {
                if (selectedZone && d.zone_id !== selectedZone) return;
                const date = formatDate(d.date);
                if (date && dailyData[date]) {
                    // Only add data when values are not null/undefined
                    if (d.co2 !== null && d.co2 !== undefined) {
                        const co2Value = DataValidator.safeNumber(d.co2);
                        dailyData[date].co2.push(co2Value);
                    }
                    if (d.spl !== null && d.spl !== undefined) {
                        const splValue = DataValidator.safeNumber(d.spl);
                        dailyData[date].spl.push(splValue);
                    }
                    dailyData[date].count++;
                }
            } catch (error) {
                console.warn('Error processing sensor data:', error, d);
            }
        });

        // Process complaint data for selected zone
        if (DataValidator.isValidArray(complaintData)) {
            complaintData.forEach(d => {
                try {
                    if (selectedZone && d.zone_id !== selectedZone) return;
                    const date = formatDate(d.date);
                    if (date && dailyData[date]) {
                        const complaintCount = DataValidator.safeInteger(d.complaint_count);
                        dailyData[date].complaints += complaintCount;
                    }
                } catch (error) {
                    console.warn('Error processing complaint data:', error, d);
                }
            });
        }

        // Organize final data arrays
        const labels = [];
        const co2Data = [];
        const splData = [];
        const complaintsData = [];
        const suitabilityData = [];

        // Generate final data with proper date formatting and averages
        dateRange.forEach(date => {
            if (date && dailyData[date]) {
                // Format date for display (MM/DD format)
                const dateObj = new Date(date);
                const formattedLabel = `${(dateObj.getMonth() + 1).toString().padStart(2, '0')}/${dateObj.getDate().toString().padStart(2, '0')}`;
                labels.push(formattedLabel);
                
                // Calculate averages only when sensor data exists
                const dayData = dailyData[date];
                
                // Calculate average CO2 and SPL values
                const avgCo2 = dayData.co2.length > 0 ? 
                    dayData.co2.reduce((sum, val) => sum + val, 0) / dayData.co2.length : 0;
                const avgSpl = dayData.spl.length > 0 ? 
                    dayData.spl.reduce((sum, val) => sum + val, 0) / dayData.spl.length : 0;
                
                // Calculate cleaning suitability score based on daily average environmental data
                const avgHour = 12; // Use midday as representative hour
                const suitabilityScore = calculateSuitability(avgCo2, avgSpl, avgHour);
                
                co2Data.push(Math.round(avgCo2));
                splData.push(Math.round(avgSpl));
                complaintsData.push(dayData.complaints);
                suitabilityData.push(Math.round(suitabilityScore));
            }
        });

        // Update data quality information
        const dataQuality = {
            totalDays: dateRange.length,
            daysWithData: Object.values(dailyData).filter(d => d.count > 0).length
        };
        
        console.log('Processed data:', {
            period: selectedPeriod,
            zone: selectedZone,
            dataQuality: dataQuality,
            sampleData: { labels: labels.slice(0, 3), co2: co2Data.slice(0, 3) }
        });

        return {
            labels,
            co2: co2Data,
            spl: splData,
            complaints: complaintsData,
            suitability: suitabilityData,
            hasError: false,
            dataQuality
        };
        
    } catch (error) {
        console.error('Error in getFilteredHistoricalData:', error);
        return {
            labels: [],
            co2: [],
            spl: [],
            complaints: [],
            suitability: [],
            hasError: true,
            errorMessage: error.message || 'Unknown error occurred during data processing'
        };
    }
}

/**
 * Get zone name by zone ID
 * Input: zoneId (number) - The zone identifier
 * Output: String containing the human-readable zone name
 * Impact: Provides consistent zone naming throughout the application
 */
function getZoneName(zoneId) {
    // Return appropriate name based on zone_id
    const zoneNames = {
        8: 'Research Lab',
        30: 'Innovation Center',
        31: 'Training Hub',
        46: 'Collaboration Space'
    };
    return zoneNames[zoneId] || `Office Zone ${zoneId}`;
}

/**
 * Initialize cleaning heatmap interface and event handlers
 * Input: Uses global zones array
 * Output: Creates zone selection buttons and navigation controls
 * Impact: Sets up interactive heatmap functionality for schedule visualization
 */
function initializeHeatmap() {
    const container = document.getElementById('heatmapZoneButtons');
    container.innerHTML = '';
    
    // Create zone selection buttons
    zones.forEach((zone, index) => {
        const button = document.createElement('button');
        button.className = 'heatmap-zone-btn' + (index === 0 ? ' active' : '');
        button.textContent = zone.name.split(' - ')[0];
        button.addEventListener('click', () => {
            document.querySelectorAll('.heatmap-zone-btn').forEach(b => b.classList.remove('active'));
            button.classList.add('active');
            selectedHeatmapZone = zone.id;
            console.log('Selected heatmap zone:', selectedHeatmapZone);
            updateHeatmap();
        });
        container.appendChild(button);
    });
    
    // Set initial zone selection
    if (zones.length > 0) {
        selectedHeatmapZone = zones[0].id;
    }
    
    // Set up week navigation button event handlers
    const prevButton = document.getElementById('prevWeek');
    const nextButton = document.getElementById('nextWeek');
    
    if (prevButton) {
        prevButton.addEventListener('click', () => {
            if (currentWeekOffset > 0) {
                currentWeekOffset--;
                updateWeekDisplay();
                updateHeatmap();
                updateBestTimes();
            }
        });
    }
    
    if (nextButton) {
        nextButton.addEventListener('click', () => {
            if (currentWeekOffset < totalWeeks - 1) {
                currentWeekOffset++;
                updateWeekDisplay();
                updateHeatmap();
                updateBestTimes();
            }
        });
    }
    
    // Initialize display with slight delay to ensure DOM is ready
    setTimeout(() => {
        updateWeekDisplay();
        updateHeatmap();
        updateBestTimes();
    }, 100);
}

/**
 * Calculate cleaning suitability score based on environmental factors
 * Input: co2 (number|null), spl (number|null), hour (number) - Environmental data and time
 * Output: Number (0-3) representing cleaning suitability level
 * Impact: Core algorithm that determines optimal cleaning times
 */
function calculateSuitability(co2, spl, hour) {
    // Return special value if data is missing (null or undefined)
    if ((co2 === null || co2 === undefined) && (spl === null || spl === undefined)) {
        return 0; // Indicates no data available
    }
    
    let score = 2; // Default medium suitability
    
    // Score based on available data quality
    if (co2 !== null && co2 !== undefined && spl !== null && spl !== undefined) {
        // Both CO2 and sound data available
        if (co2 < 500 && spl < 45) {
            score = 3; // High suitability - low occupancy indicators
        } else if (co2 > 700 || spl > 60) {
            score = 1; // Low suitability - high occupancy indicators
        }
    } else if (co2 !== null && co2 !== undefined) {
        // Only CO2 data available
        if (co2 < 500) score = 3;
        else if (co2 > 700) score = 1;
    } else if (spl !== null && spl !== undefined) {
        // Only sound level data available
        if (spl < 45) score = 3;
        else if (spl > 60) score = 1;
    }
    
    // Time-based bonus for optimal cleaning hours (early morning/late evening)
    if (hour < 8 || hour >= 18) {
        score = Math.min(3, score + 1); // Cap at maximum score of 3
    }
    
    return score;
}

/**
 * Get human-readable suitability text from numeric score
 * Input: score (number) - Suitability score from calculateSuitability
 * Output: String description of suitability level
 * Impact: Provides consistent text representation for UI display
 */
function getSuitabilityText(score) {
    switch (score) {
        case 3:
            return 'HIGH';
        case 2:
            return 'MED';
        case 1:
            return 'LOW';
        default:
            return 'N/A';
    }
}

/**
 * Update heatmap display with current zone data
 * Input: Uses global selectedHeatmapZone and sensorData
 * Output: Renders D3.js heatmap visualization in container
 * Impact: Primary function for displaying cleaning schedule heatmap
 * Considering that most office environments have relatively fixed usage patterns and cleaning needs exhibit a certain degree of periodicity,I further utilized data from the same day of the week over the past period to simulate future scheduling. For example, historical data from Mondays can serve as the basis for predicting next Monday's cleaning schedule. This approach not only enhances the rationality of recommendations but also strengthens the system's proactive support for future scheduling.
 */
function updateHeatmap() {
    const container = document.getElementById('cleaningHeatmap');
    if (!container) {
        console.error('Heatmap container not found');
        return;
    }
    
    // Show loading state while processing
    ErrorHandler.showLoadingState(container, 'Generating heatmap...');
    
    try {
        // Validate required data availability
        if (!DataValidator.isValidArray(sensorData)) {
            ErrorHandler.showNoDataMessage(container, 'Sensor data not available, unable to generate heatmap');
            return;
        }
        
        if (!selectedHeatmapZone) {
            ErrorHandler.showNoDataMessage(container, 'Please select a zone to view heatmap');
            return;
        }
    
        // Filter data for selected zone
        const zoneData = sensorData.filter(d => d.zone_id === selectedHeatmapZone);
        console.log(`Updating heatmap for zone ${selectedHeatmapZone}, found ${zoneData.length} data points`);
        
        if (zoneData.length === 0) {
            const zoneName = zones.find(z => z.id === selectedHeatmapZone)?.name || `Zone ${selectedHeatmapZone}`;
            ErrorHandler.showNoDataMessage(container, `${zoneName} has no data available, please select another zone or try again later`);
            return;
        }
        
        // Define heatmap structure (weekdays and working hours)
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const hours = Array.from({length: 13}, (_, i) => i + 7); // 7:00 AM to 7:00 PM
        
        // Process raw data into heatmap format
        const heatmapData = processHeatmapData(zoneData, days, hours);
            
        // Check processed data quality
        const validDataCount = heatmapData.filter(d => d.hasData).length;
        const totalCells = heatmapData.length;
        const dataCompleteness = (validDataCount / totalCells) * 100;
        
        console.log(`Heatmap data quality: ${validDataCount}/${totalCells} (${dataCompleteness.toFixed(1)}%)`);
        
        // Show warning if data completeness is too low
        if (dataCompleteness < 20) {
            const zoneName = zones.find(z => z.id === selectedHeatmapZone)?.name || `Zone ${selectedHeatmapZone}`;
            container.innerHTML = `
                <div class="low-data-warning">
                    <div class="warning-icon">⚠️</div>
                    <h3>Insufficient Data</h3>
                    <p>${zoneName} has low data completeness (${dataCompleteness.toFixed(1)}%)</p>
                    <p>Heatmap may not be accurate, consider selecting another zone or waiting for more data</p>
                    <button class="continue-btn" onclick="continueWithLowData()">Show Anyway</button>
                </div>
            `;
            
            // Add function to continue with low data
            window.continueWithLowData = () => {
                createD3Heatmap(container, heatmapData, days, hours);
            };
            return;
        }
    
        // Create SVG heatmap visualization using D3.js
        createD3Heatmap(container, heatmapData, days, hours);
        
        // Update related UI components
        updateDataWarning();
        generateInsights();
            
    } catch (error) {
        console.error('Error updating heatmap:', error);
        ErrorHandler.showErrorState(container, error, 'updateHeatmap()');
    }
}

// Color scale configuration for heatmap visualization
const colorScale = d3.scaleOrdinal()
    .domain([1, 2, 3])
    .range([
        'rgba(255, 107, 107, 0.8)',  // Score 1: Light red for unsuitable times
        'rgba(255, 183, 77, 0.8)',   // Score 2: Orange for moderate suitability
        'rgba(178, 227, 198, 0.8)'   // Score 3: Green for high suitability
    ]);

// Legend color mapping for UI consistency
const legendColors = {
    high: '#b2e3c6',    // Green for high suitability
    medium: '#ffb74d',   // Orange for medium suitability
    low: '#ff6b6b'      // Red for low suitability
};

// Create D3 heatmap
function createD3Heatmap(container, data, days, hours) {
    // Optimized layout dimensions with increased top space for title
    const margin = {top: 120, right: 40, bottom: 60, left: 80}; // Increased top space
    const cellSize = 65; // Increased cell size for better visibility
    const width = cellSize * hours.length;
    const height = cellSize * days.length;
    
    // Clear previous content and tooltip
    d3.select(container).selectAll("*").remove();
    d3.select("body").selectAll(".heatmap-tooltip").remove();
    
    // Create tooltip
    const tooltip = d3.select("body").append("div")
        .attr("class", "heatmap-tooltip")
        .style("opacity", 0)
        .style("position", "absolute")
        .style("background-color", "#f5f7fa")
        .style("border", "1px solid #e5e7eb")
        .style("border-radius", "8px")
        .style("padding", "12px")
        .style("box-shadow", "0 4px 6px rgba(0, 0, 0, 0.1)")
        .style("font-family", "Inter, system-ui, sans-serif")
        .style("font-size", "14px")
        .style("pointer-events", "none")
        .style("z-index", "1000");
    
    // Create SVG with optimized dimensions
    const svg = d3.select(container)
        .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
        .style("min-width", (width + margin.left + margin.right) + "px")
        .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);
    
    // Draw cells with larger dimensions for better visibility
    svg.selectAll(".cell")
        .data(data)
        .enter().append("rect")
        .attr("x", d => (d.hour - 7) * cellSize)
        .attr("y", d => d.day * cellSize)
        .attr("width", cellSize - 3) // Slightly increase spacing
        .attr("height", cellSize - 3)
        .attr("fill", d => {
            if (d.isEmpty) {
                return '#f3f4f6'; // Gray color for no data
            }
            return colorScale(d.score);
        })
        .attr("rx", 6) // Increased border radius
        .style("stroke", d => d.isEmpty ? "#d1d5db" : "#ffffff")
        .style("stroke-width", 2)
        .style("cursor", "pointer")
        .style("filter", d => d.isEmpty ? "none" : "drop-shadow(0 2px 4px rgba(0,0,0,0.1))")
        .style("opacity", d => d.isEmpty ? 0.6 : 1)
        .on("mouseover", function(event, d) {
            if (!d.isEmpty) {
            d3.select(this)
                .style("stroke", "#e5e7eb")
                .style("stroke-width", 3)
                    .style("filter", "drop-shadow(0 4px 8px rgba(0,0,0,0.15))");
            }
            
            tooltip.transition().duration(200).style("opacity", .9);
            
            if (d.isEmpty) {
                // Check if no data due to date range limitations
                const currentWeekStart = new Date('2019/8/16');
                currentWeekStart.setDate(currentWeekStart.getDate() + (currentWeekOffset * 7));
                const dataEndDate = new Date('2019/9/16');
                const cellDate = new Date(currentWeekStart);
                cellDate.setDate(cellDate.getDate() + d.day);
                
                let noDataReason = '';
                if (cellDate > dataEndDate) {
                    noDataReason = 'Data collection period has ended';
                } else {
                    noDataReason = 'No sensor data available for this time slot';
                }
                
                tooltip.html(`
                    <div style="margin-bottom: 8px; font-weight: 600; color: #1f2937;">
                        ${d.dayName} ${d.hour}:00
                    </div>
                    <div style="color: #6b7280; text-align: center;">
                        <strong style="color: #f59e0b;">⚠️ No Data Available</strong><br>
                        <small>${noDataReason}</small>
                    </div>
                `);
            } else {
            tooltip.html(`
                <div style="margin-bottom: 8px; font-weight: 600; color: #1f2937;">
                    ${d.dayName} ${d.hour}:00
                </div>
                <div style="color: #4b5563; margin-bottom: 4px;">
                    <strong style="color: #1f2937;">CO₂:</strong> ${d.co2 || 'N/A'} ppm
                </div>
                <div style="color: #4b5563; margin-bottom: 4px;">
                    <strong style="color: #1f2937;">Sound:</strong> ${d.spl || 'N/A'} dB
                </div>
                <div style="color: #4b5563; margin-bottom: 4px;">
                    <strong style="color: #1f2937;">Suitability:</strong> ${
                        d.score === 3 ? '<span style="color: #059669;">HIGH</span>' : 
                        d.score === 2 ? '<span style="color: #d97706;">MED</span>' : 
                        '<span style="color: #dc2626;">LOW</span>'
                    }
                </div>
                <div style="color: #4b5563;">
                    <strong style="color: #1f2937;">Recommendation:</strong><br>${
                        d.score === 3 ? '<span style="color: #059669;">Ideal for cleaning</span>' : 
                        d.score === 2 ? '<span style="color: #d97706;">Quick cleaning possible</span>' : 
                        '<span style="color: #dc2626;">Avoid cleaning</span>'
                    }
                </div>
                `);
            }
            
            tooltip
            .style("left", (event.pageX + 10) + "px")
            .style("top", (event.pageY - 28) + "px");
        })
        .on("mouseout", function(d) {
            if (!d.isEmpty) {
            d3.select(this)
                    .style("stroke", "#ffffff")
                    .style("stroke-width", 2)
                .style("filter", "drop-shadow(0 2px 4px rgba(0,0,0,0.1))");
            }
            tooltip.transition().duration(500).style("opacity", 0);
        });
    
    // Add score indicators with larger font size for better readability
    svg.selectAll(".score-text")
        .data(data)
        .enter().append("g")
        .attr("class", "score-label")
        .attr("transform", d => `translate(${(d.hour - 7) * cellSize + cellSize / 2}, ${d.day * cellSize + cellSize / 2})`)
        .each(function(d) {
            const g = d3.select(this);
            
            if (d.isEmpty) {
                // Display special icon for empty data
            g.append("text")
                .attr("x", 0)
                .attr("y", 0)
                .attr("text-anchor", "middle")
                .attr("alignment-baseline", "middle")
                    .style("font-size", "14px")
                    .style("font-family", "Inter, system-ui, sans-serif")
                    .style("pointer-events", "none")
                    .text("—")
                    .style("fill", "#9ca3af")
                    .style("font-weight", "bold");
            } else {
                g.append("text")
                    .attr("x", 0)
                    .attr("y", 0)
                    .attr("text-anchor", "middle")
                    .attr("alignment-baseline", "middle")
                    .style("font-size", "16px") // Increased font size
                .style("font-family", "Inter, system-ui, sans-serif")
                .style("pointer-events", "none")
                .text(d => d.score === 3 ? "●" : d.score === 2 ? "◐" : "○")
                    .style("fill", d => d.score === 3 ? "#10b981" :  
                                      d.score === 2 ? "#f59e0b" :    
                                      "#ef4444")                     
                .style("font-weight", "bold")
                    .style("opacity", 0.9);
            }
        });
    
    // Add hour labels with improved styling
    svg.selectAll(".hourLabel")
        .data(hours)
        .enter().append("text")
        .text(d => `${d}:00`)
        .attr("x", (d, i) => i * cellSize + cellSize / 2)
        .attr("y", -15)
        .style("text-anchor", "middle")
        .style("font-size", "14px")
        .style("font-weight", "600")
        .style("fill", "#374151");
    
    // Add day labels with improved styling
    svg.selectAll(".dayLabel")
        .data(days)
        .enter().append("text")
        .text(d => d.substring(0, 3))
        .attr("x", -15)
        .attr("y", (d, i) => i * cellSize + cellSize / 2)
        .style("text-anchor", "end")
        .style("font-size", "14px")
        .style("font-weight", "600")
        .style("fill", "#374151")
        .attr("alignment-baseline", "middle");
    
    // Add optimized title showing zone name and purpose
    const zoneName = zones.find(z => z.id === selectedHeatmapZone)?.name || 'Zone';
    svg.append("text")
        .attr("x", width / 2)
        .attr("y", -60) // Move to higher position
        .attr("text-anchor", "middle")
        .style("font-size", "18px")
        .style("font-weight", "700")
        .style("fill", "#1f2937")
        .text(`${zoneName} - Weekly Cleaning Schedule`);
}

/**
 * Updates best cleaning times recommendations display
 * Input: None (uses global variables and current week offset)
 * Functionality: Calculates and displays optimal cleaning times for each zone
 * Output: Updates bestTimesContainer with zone-specific recommendations
 * Impact: Provides actionable cleaning schedule guidance to users
 */
function updateBestTimes() {
    const container = document.getElementById('bestTimesContainer');
    container.innerHTML = '';
    
    // Get date range for current week based on offset
    const weekStart = new Date('2019/8/16'); // Use fixed start date
    weekStart.setDate(weekStart.getDate() + (currentWeekOffset * 7));
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 4); // Only show weekdays (Monday to Friday)
    
    console.log(`Update Best Times - Week ${currentWeekOffset + 1}: ${weekStart.toLocaleDateString()} - ${weekEnd.toLocaleDateString()}`);
    
    // Filter sensor data for current week
    const weekData = sensorData.filter(d => {
        const date = new Date(d.date);
        return date >= weekStart && date <= weekEnd;
    });
    
    console.log(`Best Times - Week data points: ${weekData.length}`);
    
    let hasAnyRecommendations = false;
    
    /**
     * Process each zone to calculate optimal cleaning times
     * Analyzes environmental data to identify low-disruption windows
     */
    zones.forEach(zone => {
        const zoneData = weekData.filter(d => d.zone_id === zone.id);
        console.log(`Zone ${zone.id} (${zone.name}): ${zoneData.length} data points`);
        
        if (zoneData.length === 0) return; // Skip zones with no data
        
        const bestTimes = findBestCleaningTimes(zoneData);
        console.log(`Zone ${zone.id} best times:`, bestTimes);
        
        if (bestTimes.length > 0) {
            hasAnyRecommendations = true;
        
        // Create zone recommendation card with time slots
        const zoneDiv = document.createElement('div');
        zoneDiv.className = 'zone-best-times';
        
        // Add zone title
        const title = document.createElement('h4');
        title.textContent = zone.name;
        zoneDiv.appendChild(title);
        
        // Add recommended time slots with environmental metrics
        bestTimes.forEach(time => {
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            
            // Calculate suitability score and visual class
            const suitabilityClass = time.score === 3 ? 'high' : 'medium';
                const suitabilityText = getSuitabilityText(time.score);
            
            // Format time display (day and hour)
            const timeText = `${time.dayName} ${time.hour}:00`;
            
            // Add environmental metric descriptions
            const metrics = [];
            if (time.co2 !== null) metrics.push(`CO₂: ${time.co2}ppm`);
            if (time.spl !== null) metrics.push(`Noise: ${time.spl}dB`);
            
            timeSlot.innerHTML = `
                <div class="time-slot-header">
                    <span class="time-slot-time">${timeText}</span>
                    <span class="time-slot-score score-${suitabilityClass}">${suitabilityText}</span>
                </div>
                <div class="time-slot-metrics">${metrics.join(' • ')}</div>
            `;
            
            zoneDiv.appendChild(timeSlot);
        });
        
            container.appendChild(zoneDiv);
        } else {
            // Show message if no suitable times found for this zone
            const zoneDiv = document.createElement('div');
            zoneDiv.className = 'zone-best-times';
            
            const title = document.createElement('h4');
            title.textContent = zone.name;
            zoneDiv.appendChild(title);
            
            const noTimesMsg = document.createElement('p');
            noTimesMsg.className = 'no-times-message';
            noTimesMsg.textContent = 'No suitable cleaning times available this week';
            noTimesMsg.style.textAlign = 'center';
            noTimesMsg.style.color = '#6b7280';
            noTimesMsg.style.fontStyle = 'italic';
            zoneDiv.appendChild(noTimesMsg);
        
        container.appendChild(zoneDiv);
        }
    });
    
    // Show general message if no recommendations found for any zone
    if (!hasAnyRecommendations) {
        const noDataDiv = document.createElement('div');
        noDataDiv.className = 'no-data-week';
        noDataDiv.style.textAlign = 'center';
        noDataDiv.style.padding = '2rem';
        noDataDiv.style.color = '#6b7280';
        
        // Check if it's the last week with partial data
        if (currentWeekOffset === 4) { // Week 5
            noDataDiv.innerHTML = `
                <div style="font-size: 1.1rem; margin-bottom: 0.5rem;">📅 Insufficient Data</div>
                <p>Week 5 has only partial data (2019/9/13-9/16), unable to generate reliable cleaning time recommendations.</p>
                <p style="margin-top: 0.5rem;"><strong>Suggestion:</strong> Check previous weeks with complete data for optimal cleaning schedules.</p>
            `;
        } else {
            noDataDiv.innerHTML = `
                <div style="font-size: 1.1rem; margin-bottom: 0.5rem;">⚠️ No Recommendations Available</div>
                <p>Insufficient data this week to generate cleaning time recommendations.</p>
            `;
        }
        
        container.appendChild(noDataDiv);
    }
    
    console.log(`Best Times update complete. Has recommendations: ${hasAnyRecommendations}`);
}

/**
 * Finds optimal cleaning times for a specific zone
 * Input: zoneData (array of sensor readings for the zone)
 * Functionality: Analyzes environmental data to identify low-disruption time windows
 * Output: Array of recommended time slots with scores and metrics
 * Impact: Provides data-driven cleaning schedule recommendations
 */
function findBestCleaningTimes(zoneData) {
    const times = [];
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    
    // Aggregate sensor data by day and hour for analysis
    const dataByDayAndHour = new Map();
    
    zoneData.forEach(d => {
        const date = new Date(d.date);
        const dayOfWeek = date.getDay();
        const dayIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
        
        // Only process weekday data (exclude weekends)
        if (dayIndex >= 0 && dayIndex < 5) {
            const hour = parseInt(d.time.split(':')[0]);
            // Only consider working hours (7 AM to 7 PM)
            if (hour >= 7 && hour <= 19) {
                const key = `${dayIndex}-${hour}`;
                if (!dataByDayAndHour.has(key)) {
                    dataByDayAndHour.set(key, {
                        co2: [],
                        spl: [],
                        count: 0
                    });
                }
                const data = dataByDayAndHour.get(key);
                data.co2.push(parseFloat(d.co2) || 0);
                data.spl.push(parseFloat(d.spl) || 0);
                data.count++;
            }
        }
    });
    
    /**
     * Evaluate each time slot for cleaning suitability
     * Based on CO2 levels (occupancy indicator) and sound levels (activity indicator)
     */
    dataByDayAndHour.forEach((data, key) => {
        const [dayIndex, hour] = key.split('-').map(Number);
        
        // Calculate average environmental metrics
        const avgCO2 = d3.mean(data.co2);
        const avgSPL = d3.mean(data.spl);
        
        // Calculate cleaning suitability score (1=low, 2=medium, 3=high)
        let score = 2; // Default medium suitability
        
        // High suitability: Low occupancy and low noise
        if (avgCO2 < 500 && avgSPL < 45) {
            score = 3; // Most suitable
        } else if (avgCO2 > 700 || avgSPL > 60) {
            score = 1; // Not suitable
        }
        
        // Time-based bonus for optimal cleaning hours (early morning/late evening)
        if (hour < 8 || hour >= 18) {
            score = Math.min(3, score + 1); // Bonus for non-working hours
        }
        
        // Only add suitable and highly suitable time slots
        if (score >= 2) {
            times.push({
                day: dayIndex,
                hour: hour,
                dayName: days[dayIndex],
                score: score,
                co2: Math.round(avgCO2),
                spl: Math.round(avgSPL)
            });
        }
    });
    
    // Sort by score and time
    times.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score; // First by score
        if (a.day !== b.day) return a.day - b.day; // Then by day
        return a.hour - b.hour; // Finally by hour
    });
    
    // Return top 3 best times
    return times.slice(0, 3);
}

/**
 * Sets up all event listeners for interactive elements
 * Input: None
 * Functionality: Attaches event handlers to buttons, modals, and keyboard events
 * Output: Functional interactive elements throughout the dashboard
 * Impact: Enables user interaction with charts, modals, and controls
 */
function setupEventListeners() {
    // Remove existing event listeners to prevent duplicates
    const chartButtons = document.querySelectorAll('.chart-btn');
    const periodButtons = document.querySelectorAll('.period-btn');
    
    // Chart metric selection buttons (CO2, Sound, Light)
    chartButtons.forEach(btn => {
        btn.removeEventListener('click', chartButtonHandler);
        btn.addEventListener('click', chartButtonHandler);
    });
    
    // Time period selection buttons (7 days, 14 days, 30 days)
    periodButtons.forEach(btn => {
        btn.removeEventListener('click', periodButtonHandler);
        btn.addEventListener('click', periodButtonHandler);
    });
    
    // Modal close button functionality
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.removeEventListener('click', closeModal);
        closeBtn.addEventListener('click', closeModal);
        console.log('Close button event listener set up');
    } else {
        console.warn('Close button not found during setup');
    }
    
    // Close modal when clicking outside the modal content
    window.removeEventListener('click', modalOutsideClickHandler);
    window.addEventListener('click', modalOutsideClickHandler);
    
    // Close modal with Escape key for accessibility
    document.removeEventListener('keydown', handleEscapeKey);
    document.addEventListener('keydown', handleEscapeKey);
}

/**
 * Handles chart metric button clicks
 * Input: Event from clicked button
 * Functionality: Updates active state and switches displayed metric
 * Output: Updates chart display to show selected metric
 * Impact: Allows users to switch between CO2, sound, and light data
 */
function chartButtonHandler() {
            document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedMetric = this.dataset.metric;
    console.log('Switched to metric:', selectedMetric);
            updateHistoricalChart();
}

/**
 * Handles time period button clicks
 * Input: Event from clicked button
 * Functionality: Updates active state and switches time period
 * Output: Updates chart to show data for selected time range
 * Impact: Allows users to view different time spans of historical data
 */
function periodButtonHandler() {
    document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedPeriod = this.dataset.period;
    console.log('Switched to time period:', selectedPeriod);
                updateHistoricalChart();
            }

/**
 * Handles clicks outside modal to close it
 * Input: Click event
 * Functionality: Checks if click target is modal background and closes modal
 * Output: Closes modal if clicked outside content area
 * Impact: Provides intuitive modal dismissal behavior
 */
function modalOutsideClickHandler(event) {
        const modal = document.getElementById('zoneModal');
        if (event.target === modal) {
            closeModal();
        }
}

/**
 * Handles Escape key press to close modal
 * Input: Keyboard event
 * Functionality: Detects Escape key and closes open modal
 * Output: Closes modal when Escape is pressed
 * Impact: Provides keyboard accessibility for modal dismissal
 */
function handleEscapeKey(event) {
    if (event.key === 'Escape') {
        const modal = document.getElementById('zoneModal');
        if (modal && modal.style.display === 'block') {
            closeModal();
        }
        }
}

/**
 * Displays detailed zone information in a modal dialog
 * Input: zone (object), data (current sensor data), status (zone status string)
 * Functionality: Populates modal with zone details, metrics, and recommendations
 * Output: Opens modal with comprehensive zone information
 * Impact: Provides detailed insights and actionable recommendations for each zone
 */
function showZoneDetails(zone, data, status) {
    const modal = document.getElementById('zoneModal');
    const modalTitle = document.getElementById('modalZoneTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = zone.name;
    
    const config = statusConfig[status];
    const historicalData = sensorData.filter(d => d.zone_id === zone.id).slice(-10);
    
    modalBody.innerHTML = `
        <div class="modal-scroll-content">
        <div class="recommendation-detail">
            <h4>Current Status: ${config.name}</h4>
            <p>${config.recommendation}</p>
            <p style="margin-top: 0.5rem;">
                <strong>Priority:</strong> 
                <span style="color: ${config.priority === 'high' ? '#10b981' : config.priority === 'medium' ? '#f59e0b' : '#ef4444'}">
                    ${config.priority.toUpperCase()}
                </span>
            </p>
        </div>
        
        <div class="recommendation-detail">
            <h4>Current Readings</h4>
            <div class="zone-metrics">
                <div class="metric-item">
                    <div class="metric-label">CO₂</div>
                    <div class="metric-value">${data ? data.co2 + ' ppm' : 'N/A'}</div>
                </div>
                <div class="metric-item">
                    <div class="metric-label">Sound</div>
                    <div class="metric-value">${data ? data.spl + ' dB' : 'N/A'}</div>
                </div>
                <div class="metric-item">
                    <div class="metric-label">Light</div>
                    <div class="metric-value">${data ? data.lux + ' lux' : 'N/A'}</div>
                </div>
            </div>
        </div>
        
        <div class="recommendation-detail">
            <h4>Cleaning Recommendations</h4>
            ${getCleaningRecommendations(status, data)}
        </div>
        
        <div class="recommendation-detail">
            <h4>Recent Trend</h4>
                <div class="chart-container" style="position: relative; height: 200px;">
                    <canvas id="modalChart"></canvas>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    
    // Re-setup close button event listener after modal content is updated
    const closeBtn = modal.querySelector('.close');
    if (closeBtn) {
        // Remove any existing event listeners first
        closeBtn.removeEventListener('click', closeModal);
        // Use addEventListener instead of onclick for consistency
        closeBtn.addEventListener('click', closeModal);
        console.log('Modal close button event listener re-attached');
    } else {
        console.warn('Close button not found in modal');
    }
    
    // Create mini chart for recent trend visualization
    setTimeout(() => {
        createModalChart(historicalData);
    }, 100);
}

/**
 * Generates specific cleaning recommendations based on zone status
 * Input: status (zone status string), data (current sensor readings)
 * Functionality: Returns HTML with tailored cleaning advice for current conditions
 * Output: HTML string with specific recommendations and priorities
 * Impact: Provides actionable guidance for cleaning staff based on real-time data
 */
function getCleaningRecommendations(status, data) {
    const recommendations = {
        empty: `
            <ul>
                <li><strong>Immediate Action:</strong> Room is vacant - optimal cleaning time</li>
                <li><strong>Priority Areas:</strong>
                    <ul>
                        <li>Floor cleaning and sanitization</li>
                        <li>Desk and workstation wiping</li>
                        <li>Replace trash bags</li>
                    </ul>
                </li>
                <li><strong>Environment:</strong> Check and refill air fresheners</li>
                <li><strong>Estimated Time:</strong> 15-20 minutes (full cleaning)</li>
            </ul>
        `,
        'just-left': `
            <ul>
                <li><strong>Time Sensitive:</strong> Take advantage of recent vacancy</li>
                <li><strong>Quick Actions:</strong>
                    <ul>
                        <li>Basic surface sanitization</li>
                        <li>Organize desks and chairs</li>
                        <li>Quick ventilation (CO₂: ${data ? data.co2 : 'N/A'} ppm)</li>
                    </ul>
                </li>
                <li><strong>Note:</strong> Occupants may return soon</li>
                <li><strong>Estimated Time:</strong> 5-10 minutes (quick clean)</li>
            </ul>
        `,
        chatting: `
            <ul>
                <li><strong>Light Disturbance:</strong> Simple cleaning possible</li>
                <li><strong>Recommended Actions:</strong>
                    <ul>
                        <li>Ask permission to empty trash bins</li>
                        <li>Replenish supplies if needed</li>
                        <li>Note areas for later deep cleaning</li>
                    </ul>
                </li>
                <li><strong>Avoid:</strong> Using noisy cleaning equipment</li>
                <li><strong>Estimated Time:</strong> 3-5 minutes (basic maintenance)</li>
            </ul>
        `,
        resting: `
            <ul>
                <li><strong>Do Not Disturb:</strong> Rest period (${data ? data.time : 'N/A'})</li>
                <li><strong>Next Steps:</strong>
                    <ul>
                        <li>Schedule cleaning after 2:00 PM</li>
                        <li>Prepare cleaning supplies</li>
                        <li>Arrange staff rotation</li>
                    </ul>
                </li>
                <li><strong>Important:</strong> Maintain quiet, do not enter</li>
                <li><strong>Schedule:</strong> Clean after 2:00 PM</li>
            </ul>
        `,
        working: `
            <ul>
                <li><strong>Do Not Disturb:</strong> Focused work in progress (CO₂: ${data ? data.co2 : 'N/A'} ppm)</li>
                <li><strong>Recommended Actions:</strong>
                    <ul>
                        <li>Postpone until work completion</li>
                        <li>Note areas needing attention</li>
                        <li>Prepare evening cleaning plan</li>
                    </ul>
                </li>
                <li><strong>Ventilation Note:</strong>${data && data.co2 > 800 ? 'Ventilation recommended' : 'No ventilation needed'}</li>
                <li><strong>Schedule:</strong> After 5:30 PM or work completion</li>
            </ul>
        `,
        meeting: `
            <ul>
                <li><strong>No Entry:</strong> Meeting in progress (Noise: ${data ? data.spl : 'N/A'} dB)</li>
                <li><strong>Next Steps:</strong>
                    <ul>
                        <li>Wait for meeting completion</li>
                        <li>Prepare quick cleaning supplies</li>
                        <li>Monitor scheduled meeting time</li>
                    </ul>
                </li>
                <li><strong>Note:</strong> Keep surrounding areas quiet</li>
                <li><strong>Wait Time:</strong> 15 minutes after meeting ends</li>
            </ul>
        `,
        evening: `
            <ul>
                <li><strong>High Priority:</strong> Optimal evening cleaning time (≥5:30 PM)</li>
                <li><strong>Full Cleaning:</strong>
                    <ul>
                        <li>Carpet vacuuming and sanitization</li>
                        <li>Deep workstation cleaning</li>
                        <li>Replace all trash bags</li>
                        <li>Replenish all supplies</li>
                    </ul>
                </li>
                <li><strong>Special Note:</strong> Check and report facility damage</li>
                <li><strong>Estimated Time:</strong> 30-45 minutes (thorough cleaning)</li>
            </ul>
        `,
        morning: `
            <ul>
                <li><strong>High Priority:</strong> Morning cleaning window (≤8:30 AM)</li>
                <li><strong>Key Tasks:</strong>
                    <ul>
                        <li>Sanitize high-touch surfaces</li>
                        <li>Ensure office area cleanliness</li>
                        <li>15-minute ventilation</li>
                    </ul>
                </li>
                <li><strong>Time Management:</strong> Must complete before 8:30 AM</li>
                <li><strong>Estimated Time:</strong> 20-30 minutes (focused cleaning)</li>
            </ul>
        `,
        error: `
            <ul>
                <li><strong>Data Error:</strong> Possible sensor malfunction</li>
                <li><strong>Required Actions:</strong>
                    <ul>
                        <li>Manual room inspection</li>
                <li>Report to maintenance team</li>
                        <li>Use standard cleaning protocol</li>
                    </ul>
                </li>
                <li><strong>Note:</strong> Document anomalies</li>
                <li><strong>Timing:</strong> Based on physical inspection</li>
            </ul>
        `
    };
    
    return recommendations[status] || recommendations.error;
}

/**
 * Creates a mini chart for the modal dialog showing recent trends
 * Input: data (array of recent sensor readings for the zone)
 * Functionality: Creates a dual-axis line chart showing CO2 and sound trends
 * Output: Renders Chart.js chart in modal with recent environmental data
 * Impact: Provides visual context for recent zone activity patterns
 */
function createModalChart(data) {
    const ctx = document.getElementById('modalChart');
    if (!ctx) return;
    
    // Use D3 to process and analyze the data
    const processedData = d3.group(data, d => d.time);
    const timeExtent = d3.extent(data, d => d.time);
    const co2Extent = d3.extent(data, d => d.co2);
    const splExtent = d3.extent(data, d => d.spl);
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map(d => d.time),
            datasets: [
                {
                    label: 'CO₂',
                    data: data.map(d => d.co2),
                    borderColor: '#a7c7e7',
                    yAxisID: 'y'
                },
                {
                    label: 'Sound',
                    data: data.map(d => d.spl),
                    borderColor: '#ffb74d',
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    labels: {
                        font: {
                            family: 'Inter',
                            weight: '500'
                        }
                    }
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'CO₂ (ppm)',
                        font: {
                            family: 'Inter',
                            weight: '500'
                        }
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Sound (dB)',
                        font: {
                            family: 'Inter',
                            weight: '500'
                        }
                    },
                    grid: {
                        drawOnChartArea: false,
                    }
                }
            }
        }
    });
}

/**
 * Closes the zone details modal dialog
 * Input: None (or optional event object if called from event handler)
 * Functionality: Hides the modal, prevents event bubbling, and provides error handling
 * Output: Closes modal and logs operation status
 * Impact: Allows users to dismiss detailed zone information reliably
 */
function closeModal(event) {
    try {
        // Prevent event bubbling if called from event handler
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        
        console.log('Attempting to close modal...');
        const modal = document.getElementById('zoneModal');
        
        if (modal) {
            // Hide the modal
            modal.style.display = 'none';
            
            // Remove any potential modal chart instances to prevent memory leaks
            const modalChart = document.getElementById('modalChart');
            if (modalChart) {
                // Clear canvas context if it exists
                const ctx = modalChart.getContext('2d');
                if (ctx) {
                    ctx.clearRect(0, 0, modalChart.width, modalChart.height);
                }
            }
            
            console.log('✅ Modal closed successfully');
            
            // Return focus to the body for accessibility
            document.body.focus();
        } else {
            console.error('❌ Modal element #zoneModal not found');
        }
    } catch (error) {
        console.error('❌ Error closing modal:', error);
        
        // Fallback: try to hide modal anyway
        try {
            const modal = document.getElementById('zoneModal');
            if (modal) {
                modal.style.display = 'none';
                console.log('✅ Modal closed via fallback method');
            }
        } catch (fallbackError) {
            console.error('❌ Fallback modal close also failed:', fallbackError);
        }
    }
}

/**
 * Updates the week display showing current week range and navigation state
 * Input: None (uses global currentWeekOffset)
 * Functionality: Calculates week dates, formats display, and updates navigation buttons
 * Output: Updates UI with current week information and button states
 * Impact: Provides clear temporal context for heatmap and schedule data
 */
function updateWeekDisplay() {
    const weekStart = new Date('2019/8/16'); // Use fixed start date
    weekStart.setDate(weekStart.getDate() + (currentWeekOffset * 7));
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 4); // Show only weekdays (Monday to Friday)
    
    const formatDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}/${month}/${day}`;
    };
    
    // Calculate total weeks available in dataset (if not previously set)
    if (!totalWeeks) {
        const endDate = new Date('2019/9/16');
        totalWeeks = Math.ceil((endDate - weekStart) / (7 * 24 * 60 * 60 * 1000));
    }
    
    // Check data availability for this week and add warnings for partial data
    const dataEndDate = new Date('2019/9/16');
    let weekLabel = `Week ${currentWeekOffset + 1}/${totalWeeks} (${formatDate(weekStart)} - ${formatDate(weekEnd)})`;
    
    // Add data availability warning for partial weeks
    if (weekEnd > dataEndDate) {
        const lastDataDate = dataEndDate < weekEnd ? dataEndDate : weekEnd;
        weekLabel += ` ⚠️ Partial data (as of ${formatDate(lastDataDate)})`;
    }
    
    document.getElementById('currentWeek').textContent = weekLabel;
        
    // Update navigation button states and labels
    const prevButton = document.getElementById('prevWeek');
    const nextButton = document.getElementById('nextWeek');
    if (prevButton) {
        prevButton.textContent = '◀ Previous Week';
        prevButton.disabled = currentWeekOffset === 0;
    }
    if (nextButton) {
        nextButton.textContent = 'Next Week ▶';
        nextButton.disabled = currentWeekOffset >= totalWeeks - 1;
    }
}

/**
 * Updates the historical chart with filtered data based on current selections
 * Input: None (uses global selectedMetric and selectedPeriod)
 * Functionality: Retrieves filtered data, handles errors, and updates Chart.js instance
 * Output: Updates chart display with current metric and time period selection
 * Impact: Provides dynamic chart updates based on user preferences
 */
function updateHistoricalChart() {
    try {
        if (!historicalChart) {
            console.error('Historical chart not initialized');
            return;
        }

        const data = getFilteredHistoricalData();
        
        // Check for data errors and display appropriate messages
        if (data.hasError) {
            console.error('Historical data error:', data.errorMessage);
            
            // Display error state in chart container
            const chartContainer = document.getElementById('historicalChart').parentElement;
            if (chartContainer) {
                const errorDiv = document.createElement('div');
                errorDiv.className = 'chart-error-overlay';
                errorDiv.innerHTML = `
                    <div class="chart-error-content">
                        <div class="error-icon">📊</div>
                        <h4>Chart Data Unavailable</h4>
                        <p>${data.errorMessage}</p>
                        <button onclick="updateHistoricalChart()" class="retry-btn">Retry</button>
                    </div>
                `;
                
                // Remove previous error messages
                const existingError = chartContainer.querySelector('.chart-error-overlay');
                if (existingError) {
                    existingError.remove();
                }
                
                chartContainer.appendChild(errorDiv);
            }
            return;
        }
        
        // Remove error messages if they exist
        const chartContainer = document.getElementById('historicalChart').parentElement;
        if (chartContainer) {
            const existingError = chartContainer.querySelector('.chart-error-overlay');
            if (existingError) {
                existingError.remove();
            }
        }
        
        // Validate data quality before updating chart
        const hasValidData = data.labels.length > 0 && 
                           (data.co2.some(v => v !== null) || 
                            data.spl.some(v => v !== null) || 
                            data.complaints.some(v => v > 0));
        
        if (!hasValidData) {
            console.warn('No valid data for historical chart');
            
            // Display no data state
            historicalChart.data.labels = ['No Data Available'];
            historicalChart.data.datasets.forEach(dataset => {
                dataset.data = [null];
                dataset.hidden = false;
            });
            historicalChart.update();
            return;
        }
        
        // Update chart data with validated information
        historicalChart.data.labels = data.labels;
        
        if (selectedMetric === 'all') {
            // Show all datasets for comprehensive view
            historicalChart.data.datasets[0].hidden = false;
            historicalChart.data.datasets[1].hidden = false;
            historicalChart.data.datasets[2].hidden = false;
            historicalChart.data.datasets[3].hidden = false; // Cleaning suitability
            
            historicalChart.data.datasets[0].data = data.co2;
            historicalChart.data.datasets[1].data = data.spl;
            historicalChart.data.datasets[2].data = data.complaints;
            historicalChart.data.datasets[3].data = data.suitability;
    } else {
            // Only show selected dataset
            const metrics = ['co2', 'spl', 'complaints', 'suitability'];
            historicalChart.data.datasets.forEach((dataset, index) => {
                dataset.hidden = metrics[index] !== selectedMetric;
                if (!dataset.hidden) {
                    dataset.data = data[selectedMetric];
                }
            });
        }
        
        // Check data completeness and add annotations for quality assessment
        if (data.dataQuality) {
            const completeness = (data.dataQuality.daysWithData / data.dataQuality.totalDays) * 100;
            if (completeness < 50) {
                console.warn(`Historical chart data completeness is low: ${completeness.toFixed(1)}%`);
                
                // Add data quality warning to chart title
                const chartTitle = chartContainer?.querySelector('.chart-title');
                if (chartTitle) {
                    chartTitle.innerHTML = `
                        Historical Trends 
                        <small style="color: #f59e0b;">⚠️ Data Completeness: ${completeness.toFixed(1)}%</small>
                    `;
                }
            }
        }
        
        // Update chart visualization
        historicalChart.update();
        
        // Update insights panel after chart updates
        generateInsights();
    } catch (error) {
        console.error('Error updating historical chart:', error);
        
        // Display error state to user
        const chartContainer = document.getElementById('historicalChart').parentElement;
        if (chartContainer) {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'chart-error-overlay';
            errorDiv.innerHTML = `
                <div class="chart-error-content">
                    <div class="error-icon">⚠️</div>
                    <h4>Chart Update Failed</h4>
                    <p>${error.message || 'An unknown error occurred'}</p>
                    <button onclick="updateHistoricalChart()" class="retry-btn">Retry</button>
                </div>
            `;
            chartContainer.appendChild(errorDiv);
        }
    }
}

/**
 * Initializes all UI components and sets up the dashboard
 * Input: None
 * Functionality: Initializes maps, cards, charts, and event listeners
 * Output: Fully functional dashboard interface
 * Impact: Creates the complete user interface for the cleaning dashboard
 */
async function initializeUI() {
    try {
        console.log('Initializing UI components...');
        
        // Initialize time mapping system
    initializeTimeMapping();
        
        // Render zone cards with current data
    renderZoneCards();
        
        // Initialize heatmap visualization
    initializeHeatmap();
        
        // Initialize all chart components
    initializeCharts();
        
        // Set up interactive event listeners
    setupEventListeners();
        
        // Set up tab navigation listeners
    setupTabListeners();
    
    // Add zone selector to historical trends chart area
    const chartControls = document.querySelector('.chart-controls');
    if (chartControls) {
        const zoneSelector = document.createElement('div');
        zoneSelector.className = 'zone-selector';
        zoneSelector.innerHTML = `
            <label>Select Zone:</label>
            <div class="zone-buttons" id="historyZoneButtons">
                <button class="zone-btn active" data-zone="">All Zones</button>
                ${zones.map(zone => `
                    <button class="zone-btn" data-zone="${zone.id}">${zone.name}</button>
                `).join('')}
            </div>
        `;
        chartControls.appendChild(zoneSelector);

        // Add zone selection event listeners
        document.querySelectorAll('#historyZoneButtons .zone-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#historyZoneButtons .zone-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                selectedZone = btn.dataset.zone ? parseInt(btn.dataset.zone) : null;
                updateHistoricalChart();
            });
        });
        }
        
        // Generate initial insights
        generateInsights();
        
        console.log('UI initialization complete');
    } catch (error) {
        console.error('Error initializing UI:', error);
        throw error; // Propagate error for user notification
    }
}

/**
 * Updates the real-time date and time display
 * Input: None
 * Functionality: Formats current time and checks validity against data range
 * Output: Updates datetime display with current time and validation status
 * Impact: Provides real-time temporal context with data range validation
 */
function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    
    // Check if current time is within valid mapping range
    const isInValidRange = now >= new Date('2025/5/27') && now <= new Date('2025/6/16');
    const dateTimeStr = now.toLocaleDateString('en-US', options);
    
    const element = document.getElementById('currentDateTime');
    if (element) {
    element.textContent = dateTimeStr;
    element.style.color = isInValidRange ? '#1f2937' : '#ef4444';
    
    if (!isInValidRange) {
            element.title = 'Current time is outside the data mapping range (2025/5/27-2025/6/16)';
    } else {
        element.title = '';
        }
    }
}

/**
 * Initializes the time mapping system for data correlation
 * Input: None
 * Functionality: Sets up reference time ranges and calculates mapping parameters
 * Output: Configures time mapping between real time and historical data
 * Impact: Enables correlation between current time and historical patterns
 */
function initializeTimeMapping() {
    try {
        // Set reference time ranges for data mapping
        const startDate = new Date('2019/8/16');
        const endDate = new Date('2019/9/16');
        const daysDiff = Math.floor((endDate - startDate) / (24 * 60 * 60 * 1000));
        
        console.log('Time mapping initialized:', {
            referenceStart: startDate.toLocaleDateString(),
            referenceEnd: endDate.toLocaleDateString(),
            currentStart: new Date('2025/5/27').toLocaleDateString(),
            currentEnd: new Date('2025/6/16').toLocaleDateString(),
            totalDays: daysDiff
        });
    } catch (error) {
        console.error('Error initializing time mapping:', error);
    }
}

/**
 * Sets up tab navigation event listeners
 * Input: None
 * Functionality: Attaches click handlers to tab buttons for content switching
 * Output: Functional tab navigation system
 * Impact: Enables users to switch between different dashboard views
 */
function setupTabListeners() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            
            // Update active states for tabs and content
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            this.classList.add('active');
            const tabContent = document.getElementById(tabName + 'Tab');
            if (tabContent) {
                tabContent.classList.add('active');
            }
        });
    });
}

// Initialize charts
function initializeCharts() {
    try {
        initializeHistoricalChart();
        initializeComplaintChart();
    } catch (error) {
        console.error('Error initializing charts:', error);
    }
}

// Render zone cards
function renderZoneCards() {
    try {
    const container = document.getElementById('zoneCards');
        if (!container) {
            console.error('Cannot find zoneCards container');
            return;
        }
        
        // Display loading state while rendering cards
        ErrorHandler.showLoadingState(container, 'Loading zone information...');
        
        // Validate required data before proceeding
        if (!DataValidator.isValidArray(zones)) {
            ErrorHandler.showNoDataMessage(container, 'Zone data unavailable');
            return;
        }
        
        if (!DataValidator.isValidArray(sensorData)) {
            ErrorHandler.showNoDataMessage(container, 'Sensor data unavailable, cannot display zone status');
            return;
        }
        
    container.innerHTML = '';
        
        let successfulCards = 0;
        let failedCards = 0;
    
    zones.forEach(zone => {
            try {
        const latestData = getLatestZoneData(zone.id);
        const previousData = latestData ? getPreviousHourData(zone.id, latestData) : null;
        const status = determineStatus(latestData, previousData);
                const config = statusConfig[status] || statusConfig.error;
        
        const card = document.createElement('div');
        card.className = `zone-card status-${status}`;
                
                // Handle missing data scenarios with fallback values
                const displayData = {
                    co2: latestData?.co2 !== null && latestData?.co2 !== undefined ? Math.round(latestData.co2) : '--',
                    spl: latestData?.spl !== null && latestData?.spl !== undefined ? Math.round(latestData.spl) : '--',
                    lux: latestData?.lux !== null && latestData?.lux !== undefined ? Math.round(latestData.lux) : '--'
                };
                
                // Add data quality indicator for missing metrics
                let dataQualityIndicator = '';
                if (!latestData) {
                    dataQualityIndicator = '<div class="data-quality-warning">⚠️ Data unavailable</div>';
                } else {
                    const missingMetrics = [];
                    if (latestData.co2 === null || latestData.co2 === undefined) missingMetrics.push('CO₂');
                    if (latestData.spl === null || latestData.spl === undefined) missingMetrics.push('Sound');
                    if (latestData.lux === null || latestData.lux === undefined) missingMetrics.push('Light');
                    
                    if (missingMetrics.length > 0) {
                        dataQualityIndicator = `<div class="data-quality-warning">⚠️ ${missingMetrics.join(', ')} data missing</div>`;
                    }
                }
                
        card.innerHTML = `
            <div class="zone-header">
                <h3 class="zone-name">${zone.name}</h3>
                <span class="status-badge" style="background-color: ${config.badge}; color: ${config.color}">
                    ${config.name}
                </span>
            </div>
                        <p class="zone-recommendation" style="color: ${config.color};">
                ${config.recommendation}
            </p>
                    ${dataQualityIndicator}
            <div class="zone-metrics">
                        <div class="metric-item ${latestData?.co2 === null || latestData?.co2 === undefined ? 'metric-missing' : ''}">
                    <div class="metric-label">CO₂</div>
                            <div class="metric-value">${displayData.co2}</div>
                            <div class="metric-unit">ppm</div>
                </div>
                        <div class="metric-item ${latestData?.spl === null || latestData?.spl === undefined ? 'metric-missing' : ''}">
                    <div class="metric-label">Sound</div>
                            <div class="metric-value">${displayData.spl}</div>
                            <div class="metric-unit">dB</div>
                </div>
                        <div class="metric-item ${latestData?.lux === null || latestData?.lux === undefined ? 'metric-missing' : ''}">
                    <div class="metric-label">Light</div>
                            <div class="metric-value">${displayData.lux}</div>
                            <div class="metric-unit">lux</div>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => showZoneDetails(zone, latestData, status));
        container.appendChild(card);
                successfulCards++;
            } catch (error) {
                console.error(`Error rendering card for zone ${zone.id}:`, error);
                failedCards++;
                
                // Create error card for failed zone rendering
                const errorCard = document.createElement('div');
                errorCard.className = 'zone-card zone-card-error';
                errorCard.innerHTML = `
                    <div class="zone-header">
                        <h3 class="zone-name">${zone.name}</h3>
                        <span class="status-badge error">Error</span>
                    </div>
                    <div class="zone-error">
                        <div class="error-icon">⚠️</div>
                        <p>Data loading failed</p>
                        <button class="retry-btn" onclick="renderZoneCards()">Retry</button>
                    </div>
                `;
                container.appendChild(errorCard);
            }
        });
        
        console.log(`Zone cards rendered: ${successfulCards} successful, ${failedCards} failed`);
        
        // If all cards failed to render, show global error
        if (successfulCards === 0 && zones.length > 0) {
            ErrorHandler.showErrorState(container, 
                new Error('All zone cards failed to load'), 
                'renderZoneCards()');
        }
        
    } catch (error) {
        console.error('Error rendering zone cards:', error);
        const container = document.getElementById('zoneCards');
        if (container) {
            ErrorHandler.showErrorState(container, error, 'renderZoneCards()');
        }
    }
}

// Get previous hour data
function getPreviousHourData(zoneId, currentData) {
    try {
        if (!currentData) return null;
        
        const currentDate = new Date(`${currentData.date} ${currentData.time}`);
        const previousHour = new Date(currentDate.getTime() - 60 * 60 * 1000);
        
        const year = previousHour.getFullYear();
        const month = String(previousHour.getMonth() + 1).padStart(2, '0');
        const day = String(previousHour.getDate()).padStart(2, '0');
        const hour = String(previousHour.getHours()).padStart(2, '0');
        
        const dateStr = `${year}/${month}/${day}`;
        const timeStr = `${hour}:00`;
        
        return sensorData.find(d => 
            d.zone_id === zoneId && 
            d.date === dateStr && 
            d.time === timeStr
        );
    } catch (error) {
        console.error('Error getting previous hour data:', error);
        return null;
    }
}

// Initialize historical chart
function initializeHistoricalChart() {
    const ctx = document.getElementById('historicalChart').getContext('2d');
    
    historicalChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
                datasets: [
                    {
                        label: 'CO₂ (ppm)',
                data: [],
                    borderColor: '#a7c7e7',
                    backgroundColor: '#a7c7e7',
                    yAxisID: 'y',
                    tension: 0.4
                },
                {
                    label: 'Sound Level (dB)',
                        data: [],
                    borderColor: '#ffb74d',
                    backgroundColor: '#ffb74d',
                    yAxisID: 'y1',
                    tension: 0.4
                    },
                    {
                        label: 'Complaints',
                        data: [],
                    borderColor: '#ff6b6b',
                    backgroundColor: '#ff6b6b',
                    yAxisID: 'y1',
                    tension: 0.4
                    },
                    {
                        label: 'Cleaning Suitability',
                        data: [],
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        yAxisID: 'y2',
                        tension: 0.4,
                        fill: true,
                        pointStyle: 'circle',
                        pointRadius: 6,
                        pointHoverRadius: 8,
                        borderWidth: 3
                    }
                ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                intersect: false,
                },
            plugins: {
                legend: {
                        position: 'top',
                    labels: {
                            usePointStyle: true,
                            padding: 20,
                        font: {
                            family: "'Inter', sans-serif",
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    backgroundColor: 'rgba(17, 24, 39, 0.95)',
                    titleFont: {
                        family: "'Inter', sans-serif",
                        size: 14,
                        weight: '600'
                    },
                    bodyFont: {
                        family: "'Inter', sans-serif",
                        size: 13
                    },
                    padding: 12,
                    cornerRadius: 8,
                    callbacks: {
                        afterBody: function(context) {
                            // Find cleaning suitability data for tooltip enhancement
                            const suitabilityDataset = context.find(item => 
                                item.dataset.label === 'Cleaning Suitability'
                            );
                            
                            if (suitabilityDataset && suitabilityDataset.raw) {
                                const score = suitabilityDataset.raw;
                                const co2Dataset = context.find(item => 
                                    item.dataset.label === 'CO₂ (ppm)'
                                );
                                const splDataset = context.find(item => 
                                    item.dataset.label === 'Sound Level (dB)'
                                );
                                
                                let explanation = '';
                                if (score === 3) {
                                    explanation = '✅ High Suitability — Based on low CO₂ and low noise readings.';
                                } else if (score === 2) {
                                    explanation = '⚠️ Medium Suitability — Moderate environmental conditions.';
                                } else if (score === 1) {
                                    explanation = '❌ Low Suitability — High CO₂ or noise levels detected.';
                                }
                                
                                if (co2Dataset && splDataset) {
                                    explanation += `\nCO₂: ${co2Dataset.raw}ppm, Sound: ${splDataset.raw}dB`;
                                }
                                
                                return explanation;
                            }
                            return '';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                        grid: {
                        drawBorder: false,
                        color: 'rgba(107, 114, 128, 0.1)'
                        },
                    ticks: {
                        font: {
                            family: "'Inter', sans-serif",
                            size: 12
                        },
                        padding: 10
                    },
                    suggestedMin: 350,
                    suggestedMax: 700,
                    grace: '5%'
                },
                y1: {
                        position: 'right',
                    beginAtZero: false,
                        grid: {
                        drawBorder: false,
                            display: false
                    },
                    ticks: {
                        font: {
                            family: "'Inter', sans-serif",
                            size: 12
                        },
                        padding: 10
                    },
                    suggestedMin: 30,
                    suggestedMax: 70,
                    grace: '5%'
                },
                y2: {
                    position: 'right',
                    beginAtZero: false,
                    grid: {
                        drawBorder: false,
                        color: 'rgba(16, 185, 129, 0.1)',
                        display: false
                    },
                    ticks: {
                        font: {
                            family: "'Inter', sans-serif",
                            size: 12
                        },
                        padding: 10,
                        callback: function(value) {
                            const labels = {1: 'Low', 2: 'Medium', 3: 'High'};
                            return labels[value] || value;
                        }
                    },
                    min: 0.5,
                    max: 3.5,
                    stepSize: 0.5
                },
                x: {
                        grid: {
                        drawBorder: false,
                            display: false
                        },
                    ticks: {
                        font: {
                            family: "'Inter', sans-serif",
                            size: 12
                        },
                        padding: 10,
                        maxRotation: 0
                    }
                }
            }
        }
    });
    
    // Update chart data immediately
    updateHistoricalChart();
    
    return historicalChart;
}

// Initialize complaint chart (now just the ranking list)
function initializeComplaintChart() {
    try {
        // Remove canvas element reference since we're not using charts anymore
        console.log('Initializing satisfaction ranking panel...');

        // Validate complaint data before proceeding
        if (!DataValidator.isValidArray(complaintData)) {
            console.warn('Complaint data unavailable, showing empty list');
            
            const listContainer = document.getElementById('zoneComplaintList');
            if (listContainer) {
                ErrorHandler.showNoDataMessage(listContainer, 'Complaint data temporarily unavailable');
            }
            return;
        }

        // Validate zone data before creating complaint list
        if (!DataValidator.isValidArray(zones)) {
            console.error('Zone data unavailable, cannot create complaint list');
            return;
        }

        // Initialize week navigation
        setupSatisfactionWeekNavigation();
        
        // Load initial data
        updateSatisfactionData();
        
        console.log('Satisfaction ranking panel initialized successfully');
    } catch (error) {
        console.error('Error initializing satisfaction ranking:', error);
        
        const listContainer = document.getElementById('zoneComplaintList');
        if (listContainer) {
            ErrorHandler.showErrorState(listContainer, error, 'initializeComplaintChart()');
        }
    }
}

// Setup satisfaction week navigation
function setupSatisfactionWeekNavigation() {
    const prevBtn = document.getElementById('satisfactionPrevWeek');
    const nextBtn = document.getElementById('satisfactionNextWeek');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentSatisfactionWeek > 0) {
                currentSatisfactionWeek--;
                updateSatisfactionData();
                updateSatisfactionWeekDisplay();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentSatisfactionWeek < totalSatisfactionWeeks - 1) {
                currentSatisfactionWeek++;
                updateSatisfactionData();
                updateSatisfactionWeekDisplay();
            }
        });
    }
    
    updateSatisfactionWeekDisplay();
}

// Update satisfaction week display
function updateSatisfactionWeekDisplay() {
    const weekDisplay = document.getElementById('satisfactionCurrentWeek');
    const prevBtn = document.getElementById('satisfactionPrevWeek');
    const nextBtn = document.getElementById('satisfactionNextWeek');
    
    if (weekDisplay) {
        weekDisplay.textContent = `Week ${currentSatisfactionWeek + 1}/${totalSatisfactionWeeks}`;
    }
    
    if (prevBtn) {
        prevBtn.disabled = currentSatisfactionWeek <= 0;
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentSatisfactionWeek >= totalSatisfactionWeeks - 1;
    }
}

// Update satisfaction data for current week
function updateSatisfactionData() {
    try {
        // Filter complaint data for current week
        const weekStart = new Date('2019/8/16');
        weekStart.setDate(weekStart.getDate() + (currentSatisfactionWeek * 7));
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekEnd.getDate() + 6);
        
        console.log(`Loading satisfaction data for week ${currentSatisfactionWeek + 1}: ${weekStart.toLocaleDateString()} - ${weekEnd.toLocaleDateString()}`);
        
        // Filter complaints for this week
        const weekComplaints = complaintData.filter(complaint => {
            const complaintDate = new Date(complaint.date);
            return complaintDate >= weekStart && complaintDate <= weekEnd;
        });
        
        // Aggregate complaint data by zone
        const zoneComplaints = d3.rollup(
            weekComplaints,
            v => d3.sum(v, d => DataValidator.safeInteger(d.complaint_count, 0)),
            d => parseInt(d.zone_id)
        );
        
        // Create chart data for zones
        const chartData = zones.map(zone => {
            const zoneId = parseInt(zone.id);
            const count = zoneComplaints.get(zoneId) || 0;
            return {
                name: zone.name,
                count: count
            };
        }).sort((a, b) => b.count - a.count); // Sort by complaint count descending
        
        console.log(`Week ${currentSatisfactionWeek + 1} complaint data:`, chartData);
        
        // Update the ranking list
        updateZoneComplaintList(chartData);
        
    } catch (error) {
        console.error('Error updating satisfaction data:', error);
    }
}

// Update zone complaint list with new modern design
function updateZoneComplaintList(chartData) {
    const container = document.getElementById('zoneComplaintList');
    if (!container) {
        console.error('Cannot find zoneComplaintList container');
        return;
    }
    
    container.innerHTML = '';
    
    // Calculate total complaints for relative bar widths
    const totalComplaints = chartData.reduce((sum, zone) => sum + zone.count, 0);
    const maxComplaints = Math.max(...chartData.map(zone => zone.count));
    
    if (totalComplaints === 0) {
        // Show no complaints state
        container.innerHTML = `
            <div class="no-complaints-state">
                <div class="no-complaints-content">
                    <div class="success-icon">🎉</div>
                    <h3>Excellent Performance!</h3>
                    <p>No complaints received this week</p>
                    <p>All zones meet user expectations</p>
                </div>
            </div>
        `;
        return;
    }
    
    // Create complaint list items
    chartData.forEach((zone, index) => {
        const rank = index + 1;
        const barWidth = maxComplaints > 0 ? (zone.count / maxComplaints) * 100 : 0;
        
        // Determine severity based on complaint count
        let severityClass = '';
        if (zone.count === 0) severityClass = 'severity-none';
        else if (zone.count <= 5) severityClass = 'severity-low';
        else if (zone.count <= 15) severityClass = 'severity-medium';
        else if (zone.count <= 25) severityClass = 'severity-medium-high';
        else severityClass = 'severity-high';
        
        const item = document.createElement('div');
        item.className = 'complaint-item';
        
        item.innerHTML = `
            <div class="complaint-header">
                <div class="complaint-info">
                    <div class="rank-circle rank-${Math.min(rank, 5)}">${rank}</div>
                    <div class="zone-details">
                        <div class="zone-name">${zone.name}</div>
                        <div class="complaint-count">${zone.count} complaints</div>
                    </div>
                </div>
            </div>
            <div class="complaint-bar-container">
                <div class="complaint-bar ${severityClass}" data-width="${barWidth}"></div>
            </div>
        `;
        
        container.appendChild(item);
        
        // Animate bar width after a delay
        setTimeout(() => {
            const bar = item.querySelector('.complaint-bar');
            bar.style.width = barWidth + '%';
        }, 100 * index);
    });
    
    console.log('Zone complaint list updated with modern design');
}

// Animate value changes
function animateValue(elementId, newValue, hasData) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    if (!hasData) {
        element.textContent = '--';
        return;
    }
    
    const currentValue = parseInt(element.textContent) || 0;
    const difference = newValue - currentValue;
    const duration = 1000; // Animation duration in milliseconds
    const steps = 20;
    const stepDuration = duration / steps;
    const stepValue = difference / steps;
    
    let currentStep = 0;
    const interval = setInterval(() => {
        currentStep++;
        if (currentStep >= steps) {
            element.textContent = newValue;
            clearInterval(interval);
        } else {
            element.textContent = Math.round(currentValue + stepValue * currentStep);
        }
    }, stepDuration);
}

// Get latest zone data with improved error handling
function getLatestZoneData(zoneId) {
    try {
        // Get current time for time mapping
        const now = new Date();
        const hour = now.getHours();
        
        // Map to reference time range for data correlation
        const referenceStartDate = new Date('2019/8/16');
        const referenceEndDate = new Date('2019/9/16');
        const currentStartDate = new Date('2025/5/27');
        const currentEndDate = new Date('2025/6/16');
        
        // Calculate time offset for mapping current time to historical data
        const totalDays = Math.floor((referenceEndDate - referenceStartDate) / (24 * 60 * 60 * 1000));
        const currentDayOffset = Math.floor((now - currentStartDate) / (24 * 60 * 60 * 1000));
        const mappedDayOffset = ((currentDayOffset % totalDays) + totalDays) % totalDays;
        
        // Calculate mapped date based on offset
        const mappedDate = new Date(referenceStartDate);
        mappedDate.setDate(mappedDate.getDate() + mappedDayOffset);
        
        // Format date and time strings for data lookup
        const year = mappedDate.getFullYear();
        const month = String(mappedDate.getMonth() + 1).padStart(2, '0');
        const day = String(mappedDate.getDate()).padStart(2, '0');
        const dateStr = `${year}/${month}/${day}`;
        const timeStr = `${String(hour).padStart(2, '0')}:00`;
        
        console.log('Mapping time:', {
            now: now.toLocaleString(),
            mappedDate: dateStr,
            mappedTime: timeStr,
            zoneId: zoneId
        });
        
        // Find corresponding data in sensor dataset
        const data = sensorData.find(d => 
            d.zone_id === zoneId && 
            d.date === dateStr && 
            d.time === timeStr
        );
        
        if (!data) {
            console.log('No exact data found, searching for nearest data point...');
            // Try to find nearest data point for the same hour
            const sameHourData = sensorData.filter(d => 
                d.zone_id === zoneId && 
                d.time === timeStr
            );
            
            if (sameHourData.length > 0) {
                // Return data point with closest date
                return sameHourData.reduce((prev, curr) => {
                    const prevDate = new Date(prev.date);
                    const currDate = new Date(curr.date);
                    const targetDate = new Date(dateStr);
                    return Math.abs(prevDate - targetDate) < Math.abs(currDate - targetDate) ? prev : curr;
                });
            }
            
            // If still not found, return any data point for this zone
            return sensorData.find(d => d.zone_id === zoneId);
        }
        
        return data;
    } catch (error) {
        console.error('Error getting latest zone data:', error);
        return null;
    }
}

// Determine zone status
function determineStatus(currentData, previousData) {
    if (!currentData) return 'error';
    
    const hour = parseInt(currentData.time.split(':')[0]);
    const co2 = currentData.co2;
    const spl = currentData.spl;
    
    // Early morning and evening time periods
    if (hour <= 8) return 'morning';
    if (hour >= 18) return 'evening';
    
    // Determine status based on CO2 and noise levels
    if (co2 < 500 && spl < 45) {
        return 'empty';
    }
    
    if (co2 > 1000 || spl > 65) {
        return 'meeting';
    }
    
    if (previousData) {
        const co2Change = co2 - previousData.co2;
        const splChange = spl - previousData.spl;
        
        if (co2Change < -200 && splChange < -10) {
            return 'just-left';
        }
    }
    
    if (spl > 55 && spl <= 65) {
        return 'chatting';
    }
    
    if (hour >= 12 && hour <= 14) {
        return 'resting';
    }
    
    return 'working';
}

// Process heatmap data
function processHeatmapData(data, days, hours) {
    const result = [];
    const dataMap = new Map();
    
    try {
    // Calculate date range for current week
    const weekStart = new Date('2019/8/16'); // Use original data start date
    weekStart.setDate(weekStart.getDate() + (currentWeekOffset * 7));
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);
    
    console.log(`Processing week ${currentWeekOffset + 1}/${totalWeeks}: ${weekStart.toLocaleDateString()} - ${weekEnd.toLocaleDateString()}`);
    console.log(`Total input data points for zone ${selectedHeatmapZone}: ${data.length}`);
    
    // Track data points within date range and valid data points
    let dataInRange = 0;
    let validDataPoints = 0;
    
    // Aggregate data
    data.forEach(d => {
        try {
                // Validate data integrity before processing
                if (!DataValidator.validateSensorData(d)) {
                    console.warn('Invalid sensor data in heatmap processing:', d);
                    return;
                }
                
                const date = DataValidator.safeDate(d.date);
                if (!date) {
                    console.warn('Invalid date in heatmap data:', d.date);
                    return;
                }
                
            // Check if data is within current selected week
            if (date >= weekStart && date <= weekEnd) {
                dataInRange++;
                    const hour = DataValidator.safeInteger(d.time.split(':')[0]);
                const dayOfWeek = date.getDay();
                const dayIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
                
                // Log first few data points for debugging
                if (dataInRange <= 10) {
                    console.log(`Data point ${dataInRange}: ${d.date} ${d.time} (Day ${dayIndex}, Hour ${hour}) - CO2: ${d.co2}, SPL: ${d.spl}`);
                }
                
                if (dayIndex >= 0 && dayIndex < 5 && hour >= 7 && hour <= 19) {
                    const key = `${dayIndex}-${hour}`;
                    if (!dataMap.has(key)) {
                        dataMap.set(key, { co2: [], spl: [] });
                    }
                        
                        // Only add data when values are not null/undefined
                        if (d.co2 !== null && d.co2 !== undefined) {
                            const co2Value = DataValidator.safeNumber(d.co2);
                            dataMap.get(key).co2.push(co2Value);
                        }
                        if (d.spl !== null && d.spl !== undefined) {
                            const splValue = DataValidator.safeNumber(d.spl);
                            dataMap.get(key).spl.push(splValue);
                        }
                        validDataPoints++;
                }
            }
        } catch (e) {
            console.error('Error processing data point:', d, e);
        }
    });
    
    console.log(`Data in range: ${dataInRange}, Valid for heatmap: ${validDataPoints}`);
    console.log(`DataMap has ${dataMap.size} time slots with data`);
    if (dataMap.size > 0) {
        console.log(`Sample dataMap keys:`, Array.from(dataMap.keys()).slice(0, 5));
    }
    
        // Generate heatmap data for all time slots
    days.forEach((day, dayIndex) => {
        hours.forEach(hour => {
            const key = `${dayIndex}-${hour}`;
            const values = dataMap.get(key);
            
                if (values && (values.co2.length > 0 || values.spl.length > 0)) {
                    // Cell with available data
                    const co2 = values.co2.length > 0 ? Math.round(d3.mean(values.co2)) : null;
                    const spl = values.spl.length > 0 ? Math.round(d3.mean(values.spl)) : null;
                
                    // Calculate score based on available data
                    const score = calculateSuitability(co2, spl, hour);
            
            result.push({
                day: dayIndex,
                hour: hour,
                dayName: day,
                score: score,
                co2: co2,
                spl: spl,
                        hasData: true,
                        isEmpty: false,
                        dataQuality: {
                            co2Count: values.co2.length,
                            splCount: values.spl.length
                        }
                    });
                } else {
                    // Cell with no data available
                    result.push({
                        day: dayIndex,
                        hour: hour,
                        dayName: day,
                        score: 0,
                        co2: null,
                        spl: null,
                        hasData: false,
                        isEmpty: true,
                        message: `${day} ${hour}:00 no data available`,
                        dataQuality: {
                            co2Count: 0,
                            splCount: 0
                        }
            });
                }
        });
        });

        // Calculate data quality statistics
        const totalCells = result.length;
        const cellsWithData = result.filter(d => d.hasData).length;
        const dataCompleteness = (cellsWithData / totalCells) * 100;
        
        console.log(`Heatmap data processing completed: ${cellsWithData}/${totalCells} cells with data (${dataCompleteness.toFixed(1)}%)`);

        return result;
    } catch (error) {
        console.error('Error in processHeatmapData:', error);
        
        // Return empty data structure to prevent system crash
        const fallbackResult = [];
        days.forEach((day, dayIndex) => {
            hours.forEach(hour => {
                fallbackResult.push(ErrorHandler.createEmptyCell(`${day} ${hour}:00 data processing failed`));
                fallbackResult[fallbackResult.length - 1].day = dayIndex;
                fallbackResult[fallbackResult.length - 1].hour = hour;
                fallbackResult[fallbackResult.length - 1].dayName = day;
            });
        });
        
        return fallbackResult;
    }
}

// Add function to generate insights based on data
function generateInsights() {
    try {
        // Validate necessary data
        if (!DataValidator.isValidArray(sensorData)) {
            console.warn('Sensor data unavailable, skipping insight generation');
            return;
        }
        
        // Get current data
        const realtimeInsight = document.querySelector('.recommendation-section .data-insight');
        const scheduleInsight = document.querySelector('.best-times-recommendation .data-insight');
        const satisfactionInsight = document.querySelector('.satisfaction-section .data-insight');

        // Generate Real-time Recommendations insight
        if (realtimeInsight) {
            try {
                generateRealtimeInsight(realtimeInsight);
            } catch (error) {
                console.error('Error generating realtime insight:', error);
                setInsightContent(realtimeInsight, 'Real-time analysis unavailable. Data processing in progress, please try again later.', 'warning');
            }
        }

        // Generate Schedule insight
        if (scheduleInsight) {
            try {
                generateScheduleInsight(scheduleInsight);
            } catch (error) {
                console.error('Error generating schedule insight:', error);
                setInsightContent(scheduleInsight, 'Schedule analysis unavailable. Data processing in progress, please try again later.', 'warning');
            }
        }

        // Generate Satisfaction insight
        if (satisfactionInsight) {
            try {
                generateSatisfactionInsight(satisfactionInsight);
            } catch (error) {
                console.error('Error generating satisfaction insight:', error);
                setInsightContent(satisfactionInsight, 'Satisfaction analysis unavailable. Data processing in progress, please try again later.', 'warning');
            }
        }
    } catch (error) {
        console.error('Error generating insights:', error);
    }
}

// Helper function to set insight content with dynamic styling
function setInsightContent(element, content, type = 'info') {
    element.innerHTML = content;
    
    // Remove existing type classes
    element.classList.remove('insight-success', 'insight-warning', 'insight-danger', 'insight-info');
    
    // Add new type class for dynamic styling
    element.classList.add(`insight-${type}`);
}

// Generate real-time recommendations insight
function generateRealtimeInsight(element) {
    try {
        // Analyze current status of all zones
        const zoneStatuses = zones.map(zone => {
            const data = getLatestZoneData(zone.id);
            const status = determineStatus(data);
            return { zone, data, status, config: statusConfig[status] };
        });

        // Count zones by status
        const statusCounts = zoneStatuses.reduce((acc, { status }) => {
            acc[status] = (acc[status] || 0) + 1;
            return acc;
        }, {});

        // Find zones suitable for cleaning
        const idealZones = zoneStatuses.filter(({ status }) => 
            ['empty', 'just-left', 'morning', 'evening'].includes(status)
        );

        // Find zones to avoid
        const avoidZones = zoneStatuses.filter(({ status }) => 
            ['meeting', 'working'].includes(status)
        );

        // Generate insight content
        let insight = '';
        let insightType = 'info';
        
        if (idealZones.length > 0) {
            const bestZone = idealZones[0];
            insight = `<strong>🎯 Optimal Cleaning Opportunity:</strong> ${bestZone.zone.name} is currently "${bestZone.config.name}" status`;
            
            if (bestZone.data) {
                insight += ` with CO₂ at <strong>${bestZone.data.co2}ppm</strong> and noise at <strong>${bestZone.data.spl}dB</strong>.`;
            }
            
            insight += ` ${bestZone.config.recommendation}`;
            
            if (idealZones.length > 1) {
                insight += ` Additionally, <strong>${idealZones.length - 1}</strong> other zones are also suitable for cleaning.`;
            }
            insightType = 'success';
        } else if (avoidZones.length > 0) {
            insight = `<strong>⏳ Current Recommendation:</strong> All zones are currently in use.`;
            const nextAvailableTime = getNextAvailableTime();
            if (nextAvailableTime) {
                insight += ` Consider starting cleaning activities after <strong>${nextAvailableTime}</strong>.`;
            }
            insightType = 'warning';
        } else {
            insight = `<strong>✅ Normal Status:</strong> Most zones are in light-use condition, suitable for quick maintenance cleaning.`;
            insightType = 'info';
        }

        // Add air quality warnings
        const highCO2Zones = zoneStatuses.filter(({ data }) => data && data.co2 > 800);
        if (highCO2Zones.length > 0) {
            insight += ` <strong>⚠️ Air Quality Alert:</strong> ${highCO2Zones[0].zone.name} has elevated CO₂ levels, prioritize ventilation.`;
            insightType = 'danger';
        }

        setInsightContent(element, insight, insightType);
    } catch (error) {
        console.error('Error generating realtime insight:', error);
        setInsightContent(element, '<strong>Data Analysis in Progress...</strong> Retrieving latest environmental data and cleaning recommendations.', 'info');
    }
}

/**
 * Generates scheduling insights based on heatmap data analysis
 * Input: element (DOM element to display insight)
 * Functionality: Analyzes cleaning suitability patterns and provides strategic recommendations
 * Output: Updates element with scheduling insight and recommendations
 * Impact: Provides data-driven guidance for optimal cleaning scheduling
 */
function generateScheduleInsight(element) {
    try {
        const heatmapData = processHeatmapData(
            sensorData.filter(d => d.zone_id === selectedHeatmapZone), 
            ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], 
            Array.from({length: 13}, (_, i) => i + 7)
        );
            
        // Analyze suitability distribution across time slots
            const suitabilityCount = heatmapData.reduce((acc, curr) => {
                acc[curr.score] = (acc[curr.score] || 0) + 1;
                return acc;
            }, {});

        const totalSlots = heatmapData.length;
        const highSuitability = suitabilityCount[3] || 0;
        const mediumSuitability = suitabilityCount[2] || 0;
        const lowSuitability = suitabilityCount[1] || 0;

        // Find optimal time slots with highest suitability scores
            const bestHours = heatmapData
                .filter(d => d.score === 3)
            .sort((a, b) => a.day - b.day || a.hour - b.hour);

        // Analyze temporal patterns for strategic recommendations
        const morningSlots = bestHours.filter(d => d.hour <= 9).length;
        const eveningSlots = bestHours.filter(d => d.hour >= 17).length;
        const midDaySlots = bestHours.filter(d => d.hour > 9 && d.hour < 17).length;

        let insight = '';
        let insightType = 'info';
        const zoneName = zones.find(z => z.id === selectedHeatmapZone)?.name || 'Current Zone';

        if (highSuitability > 0) {
            const percentage = Math.round((highSuitability / totalSlots) * 100);
            insight = `<strong>📊 Cleaning Window Analysis:</strong> ${zoneName} has <strong>${highSuitability}</strong> high-suitability time slots this week (${percentage}%).`;
            
            if (morningSlots > eveningSlots) {
                insight += ` <strong>🌅 Best Strategy:</strong> Prioritize morning cleaning (${morningSlots} slots available)`;
            } else if (eveningSlots > morningSlots) {
                insight += ` <strong>🌆 Best Strategy:</strong> Prioritize evening cleaning (${eveningSlots} slots available)`;
            } else {
                insight += ` <strong>⚖️ Flexible Scheduling:</strong> Both morning and evening offer good opportunities`;
            }

            if (bestHours.length > 0) {
                const firstBest = bestHours[0];
                insight += `, recommend starting from <strong>${firstBest.dayName} ${firstBest.hour}:00</strong>.`;
            }
            insightType = 'success';
        } else if (mediumSuitability > lowSuitability) {
            insight = `<strong>⚡ Moderate Cleaning:</strong> ${zoneName} primarily has medium-suitability periods this week. Recommend <strong>quick cleaning</strong> rather than deep cleaning.`;
            insightType = 'warning';
            } else {
            insight = `<strong>🚫 Busy Zone:</strong> ${zoneName} has high usage frequency this week. Consider <strong>adjusting cleaning strategy</strong> to non-working hours or weekends.`;
            insightType = 'danger';
        }

        // Add efficiency improvement suggestions
        if (highSuitability + mediumSuitability < totalSlots * 0.3) {
            insight += ` <strong>💡 Suggestion:</strong> Consider coordinating with zone managers to optimize usage schedules.`;
        }

        setInsightContent(element, insight, insightType);
    } catch (error) {
        console.error('Error generating schedule insight:', error);
        setInsightContent(element, '<strong>Schedule Analysis in Progress...</strong> Analyzing optimal cleaning time windows.', 'info');
            }
        }

/**
 * Generates satisfaction insights based on complaint data analysis
 * Input: element (DOM element to display insight)
 * Functionality: Analyzes complaint patterns and identifies performance trends
 * Output: Updates element with satisfaction analysis and improvement recommendations
 * Impact: Provides actionable feedback on cleaning service quality and user satisfaction
 */
function generateSatisfactionInsight(element) {
    try {
        // Count complaints by zone for comparative analysis
            const complaintsByZone = d3.rollup(
                complaintData,
                v => d3.sum(v, d => d.complaint_count),
            d => parseInt(d.zone_id)
            );

        // Calculate total complaints and average for benchmarking
        const totalComplaints = Array.from(complaintsByZone.values()).reduce((a, b) => a + b, 0);
        const avgComplaints = totalComplaints / zones.length;

        // Find problem zones and well-performing zones
        const zoneAnalysis = zones.map(zone => ({
            zone,
            complaints: complaintsByZone.get(parseInt(zone.id)) || 0
        })).sort((a, b) => b.complaints - a.complaints);

        const worstZone = zoneAnalysis[0];
        const bestZone = zoneAnalysis[zoneAnalysis.length - 1];
        const problemZones = zoneAnalysis.filter(z => z.complaints > avgComplaints);

        let insight = '';
        let insightType = 'info';

        if (totalComplaints === 0) {
            insight = `<strong>🏆 Excellent Performance:</strong> <strong>Zero complaints</strong> this week! All zones meet user expectations. Continue maintaining current cleaning standards and frequency.`;
            insightType = 'success';
        } else if (worstZone.complaints > avgComplaints * 2) {
            // Clear problem zone identification
            const percentage = Math.round((worstZone.complaints / totalComplaints) * 100);
            insight = `<strong>🎯 Priority Focus:</strong> ${worstZone.zone.name} received <strong>${worstZone.complaints}</strong> complaints (${percentage}% of total).`;
            
            // Analyze possible causes using environmental data
            const zoneData = getLatestZoneData(worstZone.zone.id);
            if (zoneData) {
                if (zoneData.co2 > 700) {
                    insight += ` Possible cause: Poor air quality (CO₂ ${zoneData.co2}ppm).`;
                } else if (zoneData.spl > 60) {
                    insight += ` Possible cause: High ambient noise (${zoneData.spl}dB).`;
                }
            }
            
            insight += ` <strong>📋 Recommendation:</strong> Increase cleaning frequency and inspect hygiene blind spots.`;
            insightType = 'danger';
        } else if (problemZones.length > 1) {
            // Multiple zones with issues
            insight = `<strong>📈 Overall Improvement:</strong> <strong>${problemZones.length}</strong> zones have above-average complaints.`;
            insight += ` Main problem areas: ${problemZones.slice(0, 2).map(z => z.zone.name).join(', ')}.`;
            insight += ` <strong>📋 Recommendation:</strong> Review cleaning procedures to ensure standardized execution.`;
            insightType = 'warning';
            } else {
            // Overall good performance
            insight = `<strong>✅ Stable Performance:</strong> Complaints are relatively evenly distributed, totaling <strong>${totalComplaints}</strong>.`;
            if (bestZone.complaints === 0) {
                insight += ` ${bestZone.zone.name} performs best (zero complaints) and can serve as a benchmark.`;
            }
            insight += ` <strong>📋 Recommendation:</strong> Maintain current cleaning standards and continue monitoring user feedback.`;
            insightType = 'success';
        }

        // Add trend analysis for temporal insights
        const recentComplaints = complaintData.filter(d => {
            const date = new Date(d.date);
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return date >= weekAgo;
        });

        const recentTotal = recentComplaints.reduce((sum, d) => sum + d.complaint_count, 0);
        if (recentTotal < totalComplaints * 0.3) {
            insight += ` <strong>📈 Trend:</strong> Recent complaints significantly decreased, cleaning quality is improving.`;
        } else if (recentTotal > totalComplaints * 0.7) {
            insight += ` <strong>📉 Trend:</strong> Recent complaints concentrated, requires immediate attention.`;
            insightType = 'danger';
        }

        // Add simulation disclaimer for transparency
        insight += ` <br><br><small><em>💡 Note: This analysis is based on simulated complaint data for demonstration purposes.</em></small>`;

        setInsightContent(element, insight, insightType);
    } catch (error) {
        console.error('Error generating satisfaction insight:', error);
        setInsightContent(element, '<strong>Satisfaction Analysis in Progress...</strong> Analyzing user feedback and complaint trends.', 'info');
    }
}

/**
 * Helper function to get next available cleaning time based on current time
 * Input: None (uses current time)
 * Functionality: Calculates next optimal cleaning window based on time of day
 * Output: String describing next available cleaning time
 * Impact: Provides immediate actionable timing guidance for cleaning staff
 */
function getNextAvailableTime() {
    const now = new Date();
    const currentHour = now.getHours();
    
    if (currentHour < 8) {
        return "8:00 AM";
    } else if (currentHour < 12) {
        return "12:00 PM (lunch break)";
    } else if (currentHour < 18) {
        return "6:00 PM (after work hours)";
    } else {
        return "tomorrow morning 8:00 AM";
    }
}

/**
 * Updates data warning information below heatmap legend
 * Input: None (uses global currentWeekOffset)
 * Functionality: Shows/hides warning for partial data availability
 * Output: Updates warning display based on current week selection
 * Impact: Provides transparency about data completeness to users
 */
function updateDataWarning() {
    const warningContainer = document.getElementById('heatmapDataWarning');
    if (!warningContainer) return;
    
    // Check if we're in week 5 (0-indexed = 4) which has partial data
    if (currentWeekOffset === 4) {
        warningContainer.style.display = 'block';
        warningContainer.innerHTML = `
            <div class="warning-content">
                <span class="warning-icon">⚠️</span>
                <span class="warning-text">Partial data (as of 2019/09/16)</span>
            </div>
        `;
    } else {
        warningContainer.style.display = 'none';
    }
}

// Color scale for heatmap