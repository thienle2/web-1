import { assets } from "@/lib/paraform/assets";

type IconName = keyof typeof assets;

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

export default function Icon({ name, size = 24, className = "" }: IconProps) {
  return (
    <span
      className={`relative inline-block shrink-0 overflow-clip ${className}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assets[name]}
        alt=""
        className="size-full max-w-none object-contain"
      />
    </span>
  );
}
