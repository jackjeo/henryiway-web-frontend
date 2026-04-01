import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import MindLinkChat from './MindLinkChat'

export default function Layout() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-card border-b border-border flex items-center justify-between px-6">
          <div className="text-lg font-semibold">亨瑞艾维</div>
          <div className="flex items-center gap-4">
            <span className="text-text-secondary text-sm">管理员</span>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-medium">
              A
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
      <MindLinkChat />
    </div>
  )
}