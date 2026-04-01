import { useEffect, useRef, useState } from 'react'
import { MessageCircle, X } from 'lucide-react'

export default function MindLinkChat() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://cdn.mindlink.ai/mindlink-sdk.js'
    script.async = true
    script.onload = () => setIsLoaded(true)
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  useEffect(() => {
    if (isLoaded && isOpen && containerRef.current) {
      containerRef.current.innerHTML = ''
      const chat = document.createElement('mindlink-chat')
      chat.setAttribute('app-id', 'henryiway-compliance')
      chat.setAttribute('theme', 'dark')
      containerRef.current.appendChild(chat)
    }
  }, [isLoaded, isOpen])

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen ? (
        <div className="bg-card border border-border rounded-lg shadow-lg w-80 h-96 flex flex-col">
          <div className="flex items-center justify-between p-3 border-b border-border">
            <span className="font-medium">AI 助手</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-text-secondary hover:text-white"
            >
              <X size={18} />
            </button>
          </div>
          <div ref={containerRef} className="flex-1" />
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-primary rounded-full shadow-lg flex items-center justify-center hover:bg-primary/90 transition-colors"
        >
          <MessageCircle size={24} className="text-white" />
        </button>
      )}
    </div>
  )
}