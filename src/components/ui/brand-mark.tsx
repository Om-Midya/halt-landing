import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  size?: number;
};

const BrandMark = ({ className, size = 22 }: Props) => {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" stroke="rgba(255,255,255,0.18)" />
        <path
          d="M8 22 L16 8 L24 22 Z"
          stroke="#B794F4"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="17.5" r="1.6" fill="#B794F4" />
        <path d="M8 22 L24 22" stroke="rgba(183,148,244,0.4)" strokeWidth="1" />
      </svg>
      <span className="font-display text-[20px] tracking-editorial leading-none">
        Halt<span className="text-plasma-300">.</span>
      </span>
    </span>
  );
};

export default BrandMark;
