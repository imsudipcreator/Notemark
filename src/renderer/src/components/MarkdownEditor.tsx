import { codeBlockPlugin, headingsPlugin, imagePlugin, jsxPlugin, linkPlugin, listsPlugin, markdownShortcutPlugin, MDXEditor, quotePlugin, tablePlugin } from '@mdxeditor/editor';
// import '@mdxeditor/editor/style.css';
import { useMarkdownEditor } from '@renderer/hooks/useMarkdownEditor';
import React from 'react';
import Notemark from '../assets/notemark-icon.svg';

const MarkdownEditor = (): React.JSX.Element | null => {
    const { selectedNote, editorRef, handleAutoSaving, handleBlur } = useMarkdownEditor()
    if (!selectedNote) {
        return (
            <div className="w-full h-full flex flex-col justify-center items-center gap-2">
                <img src={Notemark} alt="" className='size-42 select-none' />
                <h1 className="text-xl text-zinc-500">No note selected</h1>
            </div>
        )
    }
    return (
        <MDXEditor
            ref={editorRef}
            key={selectedNote.title}
            onChange={handleAutoSaving}
            onBlur={handleBlur}
            plugins={[headingsPlugin(), listsPlugin(), markdownShortcutPlugin(), quotePlugin(), imagePlugin(), codeBlockPlugin(), tablePlugin(), linkPlugin(), jsxPlugin()]}
            markdown={selectedNote.content}
            contentEditableClassName="outline-none min-h-screen max-w-none text-lg px-8 py-5 caret-yellow-500 prose prose-invert prose-p:my-3 prose-p:leading-relaxed prose-headings:my-4 prose-blockquote:my-4 prose-ul:my-2 prose-li:my-0 prose-code:px-1 prose-code:text-red-500 prose-code:before:content-[''] prose-code:after:content-['']"
        />
    )
}

export default MarkdownEditor