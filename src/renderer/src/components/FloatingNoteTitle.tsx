import { selectedNoteAtom } from '@renderer/store'
import { cn } from '@renderer/utils'
import { useAtomValue } from 'jotai'
import React, { ComponentProps } from 'react'

const FloatingNoteTitle = ({ className, ...props }: ComponentProps<'div'>): React.JSX.Element | null => {
    const selectedNote = useAtomValue(selectedNoteAtom)

    if (!selectedNote) return null

    return (
        <div className={cn(className, "flex justify-center")} {...props}>
            <span className='text-xs text-gray-400'>{selectedNote.title}</span>
        </div>
    )
}

export default FloatingNoteTitle