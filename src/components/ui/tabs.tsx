import { useState, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface Tab {
  label: string
  value: string
  content: ReactNode
}

interface TabsProps {
  tabs: Tab[]
  defaultValue?: string
  className?: string
}

export function Tabs({ tabs, defaultValue, className }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultValue || tabs[0]?.value)

  const currentContent = tabs.find((t) => t.value === activeTab)?.content

  return (
    <div className={className}>
      <div className="flex border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={cn(
              'px-4 py-2 text-sm font-medium transition-colors',
              activeTab === tab.value
                ? 'text-primary border-b-2 border-primary'
                : 'text-text-secondary hover:text-white'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-4">{currentContent}</div>
    </div>
  )
}