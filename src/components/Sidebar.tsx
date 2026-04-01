import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Building2,
  BookOpen,
  ClipboardList,
  CheckSquare,
  FileText,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const navItems = [
  { path: '/dashboard', label: '首页', icon: LayoutDashboard },
  { path: '/org', label: '组织架构', icon: Building2 },
  { path: '/regulations', label: '法规知识库', icon: BookOpen },
  { path: '/questionnaire', label: 'AI问卷', icon: ClipboardList },
  { path: '/tasks', label: '合规任务', icon: CheckSquare },
  { path: '/reports', label: '报告', icon: FileText },
  { path: '/discussions', label: '讨论平台', icon: MessageSquare },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        'bg-card border-r border-border flex flex-col transition-all duration-300',
        collapsed ? 'w-16' : 'w-56'
      )}
    >
      <div className="h-14 flex items-center justify-center border-b border-border">
        {!collapsed && (
          <span className="text-primary font-bold text-lg">IWAY</span>
        )}
        {collapsed && <span className="text-primary font-bold text-xl">I</span>}
      </div>

      <nav className="flex-1 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-4 py-3 text-sm transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary border-r-2 border-primary'
                  : 'text-text-secondary hover:text-white hover:bg-border/50'
              )
            }
          >
            <item.icon size={20} />
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="h-10 flex items-center justify-center border-t border-border text-text-secondary hover:text-white"
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>
    </aside>
  )
}