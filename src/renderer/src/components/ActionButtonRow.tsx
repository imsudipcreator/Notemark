import React, { ComponentProps } from 'react'
import { DeleteNoteButton, NewNoteButton } from './button'

const ActionButtonRow = ({ ...props }: ComponentProps<'div'>): React.JSX.Element => {
    return (
        <div {...props}>
            <NewNoteButton className='flex items-center gap-1' />
            <DeleteNoteButton className='p-2' />
        </div>
    )
}

export default ActionButtonRow