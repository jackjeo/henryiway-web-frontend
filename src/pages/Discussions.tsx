import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import {
  MessageSquare,
  Plus,
  Send,
  Image,
  ChevronRight,
  Clock,
  Reply,
  User,
  ArrowRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Post {
  id: string
  title: string
  content: string
  category: 'safety' | 'environmental' | 'labor' | 'general'
  author: string
  createdAt: string
  replies: number
}

interface ReplyItem {
  id: string
  author: string
  content: string
  createdAt: string
  isOP?: boolean
}

const mockPosts: Post[] = [
  {
    id: '1',
    title: '关于G4员工权益的审计要点讨论',
    content: '最近在做G4员工权益方面的合规审查，发现有些细节需要注意。比如员工入职培训记录是否完整、劳动合同签署是否规范等。大家有什么经验分享吗？',
    category: 'labor',
    author: '张明',
    createdAt: '2小时前',
    replies: 5,
  },
  {
    id: '2',
    title: '废水处理设施升级方案建议',
    content: '考虑到即将到来的环保检查，建议对现有的废水处理设施进行一次升级。目前的处理能力可能无法满足新标准的要求。',
    category: 'environmental',
    author: '李华',
    createdAt: '5小时前',
    replies: 12,
  },
  {
    id: '3',
    title: '车间消防设备检查时间安排',
    content: '4月份的消防设备检查已经开始接受预约，请各部门尽快联系后勤部门安排时间。逾期未检查的设备将面临停用风险。',
    category: 'safety',
    author: '王强',
    createdAt: '1天前',
    replies: 3,
  },
  {
    id: '4',
    title: '供应商审核标准统一讨论',
    content: '目前各品牌方的审核标准有所差异，是否可以建立一个统一的内部标准来应对？这样可以减少重复审核的成本。',
    category: 'general',
    author: '赵丽',
    createdAt: '2天前',
    replies: 8,
  },
]

const categoryConfig: Record<string, { label: string; variant: 'primary' | 'success' | 'warning' | 'default' }> = {
  safety: { label: '安全', variant: 'danger' },
  environmental: { label: '环保', variant: 'success' },
  labor: { label: '劳动', variant: 'warning' },
  general: { label: '综合', variant: 'default' },
}

const mockReplies: ReplyItem[] = [
  { id: '1', author: '李华', content: '这个问题确实需要重视。我们部门之前也遇到过类似的情况，建议先梳理一下现有的流程。', createdAt: '1小时前', isOP: true },
  { id: '2', author: '王强', content: '同意楼上观点。另外可以参考一下ISO的相关标准，里面有详细的指导。', createdAt: '45分钟前' },
  { id: '3', author: '孙伟', content: '@李华 能否分享一下你们部门的具体做法？', createdAt: '30分钟前' },
]

export default function Discussions() {
  const [filter, setFilter] = useState<string>('all')
  const [createOpen, setCreateOpen] = useState(false)
  const [detailOpen, setDetailOpen] = useState(false)
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [newPost, setNewPost] = useState({ title: '', content: '', category: 'general' as string })
  const [replyContent, setReplyContent] = useState('')

  const filteredPosts = filter === 'all'
    ? mockPosts
    : mockPosts.filter(p => p.category === filter)

  const handleViewDetail = (post: Post) => {
    setSelectedPost(post)
    setDetailOpen(true)
  }

  const handleCreatePost = () => {
    setCreateOpen(false)
    setNewPost({ title: '', content: '', category: 'general' })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">讨论平台</h1>
          <p className="text-text-secondary text-sm mt-1">团队协作交流合规经验</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus size={16} className="mr-1" /> 发帖
        </Button>
      </div>

      <div className="flex gap-2">
        {[
          { value: 'all', label: '全部' },
          { value: 'safety', label: '安全' },
          { value: 'environmental', label: '环保' },
          { value: 'labor', label: '劳动' },
          { value: 'general', label: '综合' },
        ].map((item) => (
          <Button
            key={item.value}
            variant={filter === item.value ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter(item.value)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredPosts.map((post) => (
          <Card
            key={post.id}
            className="cursor-pointer hover:border-primary/50 transition-colors"
            onClick={() => handleViewDetail(post)}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MessageSquare size={20} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={categoryConfig[post.category].variant}>
                      {categoryConfig[post.category].label}
                    </Badge>
                  </div>
                  <h3 className="font-medium truncate">{post.title}</h3>
                  <p className="text-text-secondary text-sm mt-1 line-clamp-2">{post.content}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-text-secondary">
                    <span className="flex items-center gap-1">
                      <User size={12} /> {post.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {post.createdAt}
                    </span>
                    <span className="flex items-center gap-1">
                      <Reply size={12} /> {post.replies} 回复
                    </span>
                  </div>
                </div>
                <ChevronRight size={18} className="text-text-secondary flex-shrink-0" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="发布新帖"
        className="max-w-lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-text-secondary mb-1">分类</label>
            <div className="flex gap-2">
              {Object.entries(categoryConfig).map(([key, config]) => (
                <button
                  key={key}
                  onClick={() => setNewPost({ ...newPost, category: key })}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-sm border transition-colors',
                    newPost.category === key
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border hover:border-primary/50'
                  )}
                >
                  {config.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm text-text-secondary mb-1">标题</label>
            <Input
              value={newPost.title}
              onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
              placeholder="请输入帖子标题"
            />
          </div>
          <div>
            <label className="block text-sm text-text-secondary mb-1">内容</label>
            <textarea
              value={newPost.content}
              onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
              placeholder="请输入帖子内容..."
              className="w-full h-32 p-3 bg-background border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Image size={14} className="mr-1" /> 添加图片
            </Button>
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t border-border">
            <Button variant="outline" onClick={() => setCreateOpen(false)}>取消</Button>
            <Button onClick={handleCreatePost} disabled={!newPost.title || !newPost.content}>发布</Button>
          </div>
        </div>
      </Dialog>

      <Dialog
        isOpen={detailOpen}
        onClose={() => setDetailOpen(false)}
        title={selectedPost?.title}
        className="max-w-2xl"
      >
        {selectedPost && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant={categoryConfig[selectedPost.category].variant}>
                {categoryConfig[selectedPost.category].label}
              </Badge>
              <span className="text-sm text-text-secondary">
                {selectedPost.author} · {selectedPost.createdAt}
              </span>
            </div>

            <div className="p-4 bg-background rounded-lg">
              <p className="text-sm whitespace-pre-wrap">{selectedPost.content}</p>
            </div>

            <div className="border-t border-border pt-4">
              <h4 className="text-sm font-medium mb-3">回复 ({mockReplies.length})</h4>
              <div className="space-y-3">
                {mockReplies.map((reply) => (
                  <div key={reply.id} className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <User size={14} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{reply.author}</span>
                        {reply.isOP && <Badge variant="primary" className="text-xs">楼主</Badge>}
                        <span className="text-xs text-text-secondary">{reply.createdAt}</span>
                      </div>
                      <p className="text-sm mt-1">{reply.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-border">
              <Input
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="输入回复内容..."
                className="flex-1"
              />
              <Button>
                <Send size={16} />
              </Button>
              <Button variant="outline">
                转任务 <ArrowRight size={14} className="ml-1" />
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  )
}