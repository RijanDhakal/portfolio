// dotted-line.tsx
import { cn } from "@/lib/utils"

type Spacing = number | string

interface DottedLineProps {
    orientation?: "vertical" | "horizontal"
    columns?: number
    rows?: number
    className?: string
    lineClassName?: string
    zIndex?: number
    maxWidth?: string
    fixed?: boolean
    top?: Spacing
    right?: Spacing
    bottom?: Spacing
    left?: Spacing
}

function toCssValue(value: Spacing) {
    return typeof value === "number" ? `${value}px` : value
}

export function DottedLine({
    orientation = "vertical",
    columns = 1,
    rows = 1,
    className,
    lineClassName = "border-white/30",
    zIndex = 0,
    maxWidth,
    fixed = false,
    top,
    right,
    bottom,
    left,
}: DottedLineProps) {
    return (
        <div
            className={cn("pointer-events-none", fixed ? "fixed" : "absolute", maxWidth, className)}
            style={{
                zIndex,
                ...(top !== undefined && { top: toCssValue(top) }),
                ...(right !== undefined && { right: toCssValue(right) }),
                ...(bottom !== undefined && { bottom: toCssValue(bottom) }),
                ...(left !== undefined && { left: toCssValue(left) }),
            }}
        >
            {orientation === "vertical" && (
                <div
                    className="absolute inset-0 grid h-full"
                    style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
                >
                    {Array.from({ length: columns }).map((_, i) => (
                        <div key={`v-${i}`} className={cn("border-l border-dashed", lineClassName)} />
                    ))}
                </div>
            )}

            {orientation === "horizontal" && (
                <div
                    className="absolute inset-0 grid w-full"
                    style={{ gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))` }}
                >
                    {Array.from({ length: rows }).map((_, i) => (
                        <div key={`h-${i}`} className={cn("border-t border-dashed", lineClassName)} />
                    ))}
                </div>
            )}
        </div>
    )
}