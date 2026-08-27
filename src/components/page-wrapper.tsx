import { type ReactNode } from "react"

interface PageWrapperProps {
    children: ReactNode
    className?: string
}

export function PageWrapper({ children, className = "" }: PageWrapperProps) {
    return (
        <div
            className={`w-full h-full overflow-y-auto scroll-smooth overflow-x-hidden scrollbar-hide ${className} md:pb-4`}
        >
            {children}
        </div>
    )
}