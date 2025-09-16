import { cn } from '@renderer/utils'
import React, { ComponentProps, forwardRef } from 'react'

export const RootLayout = ({ className, children, ...props }: ComponentProps<'main'>): React.JSX.Element => {
    return (
        <main className={cn(className, 'flex flex-row h-screen')} {...props}>
            {children}
        </main>
    )
}

export const SideBar = ({ className, children, ...props }: ComponentProps<'aside'>): React.JSX.Element => {
    return (
        <aside
            className={cn('w-[250px] h-[calc(100vh+10px)] overflow-y-auto', className)}
            {...props}
        >
            {children}
        </aside>
    )
}

export const Content = forwardRef<HTMLDivElement, ComponentProps<'div'>>(
    ({ children, className, ...props }, ref) => {
        return (
            <div ref={ref} className={cn('flex-1 h-full overflow-auto', className)} {...props}>
                {children}
            </div>
        )
    }
)
Content.displayName = "Content"