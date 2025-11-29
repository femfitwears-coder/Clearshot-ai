interface AdSlotProps {
  type: "banner" | "sidebar";
  className?: string;
}

export function AdSlot({ type, className = "" }: AdSlotProps) {
  const dimensions = type === "banner" 
    ? "w-full h-[90px] md:h-[90px]" 
    : "w-[300px] h-[250px]";

  return (
    <div
      className={`
        ${dimensions}
        rounded-xl border-2 border-dashed border-border bg-muted/30
        flex items-center justify-center
        ${className}
      `}
      data-testid={`ad-slot-${type}`}
    >
      <p className="text-sm text-muted-foreground">Advertisement</p>
    </div>
  );
}
