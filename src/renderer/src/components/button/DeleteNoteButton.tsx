import { deleteNoteAtom } from '@renderer/store'
import { useSetAtom } from 'jotai'
import React from 'react'
import { LuTrash } from 'react-icons/lu'
import ActionButton, { ActionButtonProps } from './ActionButton'

const DeleteNoteButton = ({ ...props }: ActionButtonProps): React.JSX.Element => {
    const deleteNote = useSetAtom(deleteNoteAtom)

    const handleDeletion = async (): Promise<void> => {
        await deleteNote()
    }
    return (
        <ActionButton onClick={handleDeletion} {...props}><LuTrash className='w-4 h-4 text-zinc-300' /></ActionButton>
    )
}

export default DeleteNoteButton