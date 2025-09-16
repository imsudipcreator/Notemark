import { createEmptyNoteAtom } from '@renderer/store'
import { useSetAtom } from 'jotai'
import React from 'react'
import { LuPenTool } from 'react-icons/lu'
import ActionButton, { ActionButtonProps } from './ActionButton'

const NewNoteButton = ({ ...props }: ActionButtonProps): React.JSX.Element => {
    const createEmptyNote = useSetAtom(createEmptyNoteAtom)

    const handleCreation = async (): Promise<void> => {
        await createEmptyNote()
    }
    return (
        <ActionButton onClick={handleCreation} {...props}>
            <LuPenTool className='w-4 h-4 text-zinc-300' />
            {/* <h1 className='text-zinc-300 text-sm'>New Note</h1> */}
        </ActionButton>
    )
}

export default NewNoteButton