import { cn } from '@renderer/utils'
import React, { ComponentProps } from 'react'

export type ActionButtonProps = ComponentProps<"button">

const ActionButton = ({ className, children, ...props }: ActionButtonProps): React.JSX.Element => {
    return (
        <button
            className={cn(className, 'px-2 py-1 border border-zinc-400/50 hover:bg-zinc-600/50 rounded-md transition-colors duration-100')} {...props}>
            {children}
        </button>
    )
}

export default ActionButton