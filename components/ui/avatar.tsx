import { cn, initials } from "@/lib/utils";

interface AvatarProps {
  firstName: string;
  lastName: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "size-8 text-[11px]",
  md: "size-10 text-[13px]",
  lg: "size-14 text-base",
};

export function Avatar({ firstName, lastName, className, size = "md" }: AvatarProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center rounded-full bg-gradient-to-br from-[#0A84FF] via-[#0071E3] to-[#5E5CE6] font-semibold text-white shadow-[0_6px_16px_-8px_rgba(0,113,227,0.8)]",
        sizes[size],
        className,
      )}
      aria-hidden="true"
    >
      {initials(firstName, lastName)}
    </span>
  );
}
