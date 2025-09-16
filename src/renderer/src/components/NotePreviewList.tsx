import { useNotesList } from '@renderer/hooks/useNotesList'
import { cn } from '@renderer/utils'
import React, { ComponentProps } from 'react'
import NotePreview from './NotePreview'


export type NotePreviewListProps = ComponentProps<"ul"> & {
    onSelect?: () => void
}

const NotePreviewList = ({ className, onSelect, ...props }: NotePreviewListProps): React.JSX.Element | null => {
    const { notes, selectedNoteIndex, handleNoteSelect } = useNotesList({ onSelect })
    if (!notes) return null;
    if (notes.length === 0) {
        return (
            <ul className={cn(className, "text-center pt-4")} {...props}>
                <span>No notes yet!</span>
            </ul>
        )
    }
    return (
        <ul className={className} {...props}>
            {
                notes.map((note, index) => (
                    <NotePreview
                        key={note.title + note.lastEditTime}
                        isActive={selectedNoteIndex === index}
                        onClick={handleNoteSelect(index)}
                        {...note}
                    />
                ))
            }
        </ul>
    )
}

export default NotePreviewList