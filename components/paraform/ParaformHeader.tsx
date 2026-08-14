import Icon from "@/components/paraform/Icon";

const navItems = [
  { label: "Home", active: false },
  { label: "ParaAI", active: false },
  { label: "Candidates", active: true },
  { label: "Messages", active: false },
  { label: "Settings", active: false },
];

export default function ParaformHeader() {
  return (
    <header className="flex items-center justify-between border-b border-[#c1c1c1] px-6 py-3">
      <div className="flex items-center gap-9">
        <div className="relative h-[66px] w-[132px] shrink-0">
          <Icon name="logo" size={66} className="h-[66px] w-[132px]" />
        </div>
        <nav className="flex items-center gap-6">
          {navItems.map((item) => (
            <span
              key={item.label}
              className={`text-base leading-[22px] ${
                item.active
                  ? "border-b border-black font-semibold text-[#000014]"
                  : "font-normal text-[#000014]"
              }`}
            >
              {item.label}
            </span>
          ))}
        </nav>
      </div>
      <div className="size-[30px] shrink-0 overflow-hidden rounded-full">
        <Icon name="avatarUser" size={30} className="size-[30px] rounded-full" />
      </div>
    </header>
  );
}
