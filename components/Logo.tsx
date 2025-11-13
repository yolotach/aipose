import { cn } from "@/lib/utils";
import Image from "next/image";

export function Logo({
  withLabel = true,
  className,
}: {
  className?: string;
  withLabel?: boolean;
}) {
  return (
    <span
      className={cn(
        "flex items-center font-semibold text-foreground leading-none",
        className,
      )}
    >
      <Image
        src="/images/logo.svg"
        alt="AiPose Logo"
        width={40}
        height={40}
        className="size-10"
        priority
      />
      {withLabel && (
        <span className="ml-3 text-xl font-bold block">AiPose</span>
      )}
    </span>
  );
}
