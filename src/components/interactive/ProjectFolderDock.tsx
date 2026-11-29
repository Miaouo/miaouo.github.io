import FolderFloat from './FolderFloat';

export function ProjectFolderDock() {
  const items = [
    { label: '01 MuMate', value: '/projects/mumate' },
    { label: '02 CleanZone', value: '/projects/cleanzone-insight' },
    { label: '03 MoonPhase', value: '/projects/moonphase' },
    { label: '04 FitRealm', value: '/projects/fitrealm' },
    { label: '05 PARKIO', value: '/projects/parkio' },
    { label: '06 Fire VR', value: '/projects/campus-fire-vr' },
  ];

  return (
    <div className="flex flex-col items-center justify-center pb-4 pt-6">
      <div className="flex h-[288px] w-full items-end justify-center overflow-visible">
        <FolderFloat
          items={items}
          label="2025 → 2023"
          sublabel="6 WORKS"
          trigger="hover"
          closeOnSelect={false}
          physics={true}
          drift={0.25}
          folderColor="#1D4ED8"
          frontColor="#2563EB"
          paperColor="#E0ECFF"
          itemColor="#FFFFFF"
          itemTextColor="#0F172A"
          labelColor="#FFFFFF"
          width={186}
          height={132}
          spread={136}
          lift={24}
          onSelect={(slugPath) => {
            if (slugPath) window.location.href = slugPath;
          }}
        />
      </div>
      <p className="mt-4 text-center font-mono text-[11px] text-[#64748B]">
        <span data-en>Hover &amp; drag floating chips or click any project ↗</span>
        <span data-zh>悬停展开文件夹 · 可拖拽小卡片或点击直达项目 ↗</span>
      </p>
    </div>
  );
}
