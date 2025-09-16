import { useRef } from "react"
import { Content, FloatingNoteTitle, MarkdownEditor, NotePreviewList, RootLayout, SideBar } from "./components"
import ActionButtonRow from "./components/ActionButtonRow"

function App(): React.JSX.Element {
  const contentContainerRef = useRef<HTMLDivElement>(null)

  const resetScroll = (): void => {
    contentContainerRef.current?.scrollTo(0, 0)
  }
  return (
    <RootLayout>
      <SideBar className="p-2 flex flex-col">
        <ActionButtonRow className="flex flex-row items-center justify-between" />
        <NotePreviewList className="space-y-1 mt-2" onSelect={resetScroll} />
      </SideBar>
      <Content ref={contentContainerRef} className="border-l bg-zinc-900/50 border-l-white/20">
        <FloatingNoteTitle />
        <MarkdownEditor />
      </Content>
    </RootLayout>
  )
}

export default App
