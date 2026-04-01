import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Dialog } from '@/components/ui/dialog'
import {
  Search,
  ChevronRight,
  ChevronDown,
  Upload,
  FileText,
  X,
  Link as LinkIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface RegulationCategory {
  id: string
  name: string
  children?: RegulationCategory[]
}

interface Regulation {
  id: string
  title: string
  category: string
  subcategory: string
  summary: string
  keywords: string[]
  relatedTasks: number
}

const categories: RegulationCategory[] = [
  {
    id: 'iway',
    name: 'IWAY6.0',
    children: [
      { id: 'g4', name: 'G4 员工权益' },
      { id: 'g5', name: 'G5 工作时间' },
      { id: 'g6', name: 'G6 薪酬福利' },
      { id: 'g7', name: 'G7 工作条件' },
      { id: 'g8', name: 'G8 管理体系' },
      { id: 'g9', name: 'G9 环境保护' },
    ],
  },
  { id: 'iso', name: 'ISO' },
  { id: 'sedex', name: 'SEDEX' },
  { id: 'bsci', name: 'BSCI' },
  { id: 'custom', name: '自定义' },
]

const mockRegulations: Regulation[] = [
  {
    id: '1',
    title: '员工雇佣与自由择业',
    category: 'IWAY6.0',
    subcategory: 'G4 员工权益',
    summary: '确保员工在自愿基础上就业，不得收取押金或扣押证件...',
    keywords: ['雇佣', '自由择业', '押金'],
    relatedTasks: 3,
  },
  {
    id: '2',
    title: '工作时间与休息休假',
    category: 'IWAY6.0',
    subcategory: 'G5 工作时间',
    summary: '规定标准工时、加班限制及带薪年假要求...',
    keywords: ['工时', '加班', '休假'],
    relatedTasks: 5,
  },
  {
    id: '3',
    title: '薪酬与福利标准',
    category: 'IWAY6.0',
    subcategory: 'G6 薪酬福利',
    summary: '明确最低工资标准、工资支付时间及福利待遇...',
    keywords: ['工资', '福利', '最低工资'],
    relatedTasks: 4,
  },
  {
    id: '4',
    title: '职业健康与安全',
    category: 'IWAY6.0',
    subcategory: 'G7 工作条件',
    summary: '提供安全的工作环境，配备必要的防护设施...',
    keywords: ['安全', '健康', '防护'],
    relatedTasks: 6,
  },
  {
    id: '5',
    title: '环境管理体系',
    category: 'IWAY6.0',
    subcategory: 'G9 环境保护',
    summary: '建立环境管理体系，减少污染和资源浪费...',
    keywords: ['环境', '污染', '资源'],
    relatedTasks: 2,
  },
]

function CategoryTree({
  categories,
  selectedId,
  onSelect,
}: {
  categories: RegulationCategory[]
  selectedId: string
  onSelect: (id: string) => void
}) {
  return (
    <div className="space-y-1">
      {categories.map((cat) => (
        <div key={cat.id}>
          <button
            onClick={() => onSelect(cat.id)}
            className={cn(
              'w-full flex items-center gap-2 p-2 rounded-lg text-sm transition-colors',
              selectedId === cat.id ? 'bg-primary/10 text-primary' : 'hover:bg-border/50'
            )}
          >
            {cat.children && (selectedId === cat.id ? <ChevronDown size={14} /> : <ChevronRight size={14} />)}
            <span>{cat.name}</span>
          </button>
          {cat.children && selectedId === cat.id && (
            <div className="ml-6 mt-1 space-y-1">
              {cat.children.map((child) => (
                <button
                  key={child.id}
                  onClick={() => onSelect(child.id)}
                  className={cn(
                    'w-full text-left p-2 rounded-lg text-sm transition-colors',
                    selectedId === child.id ? 'bg-primary/10 text-primary' : 'hover:bg-border/50'
                  )}
                >
                  {child.name}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default function Regulations() {
  const [selectedCategory, setSelectedCategory] = useState('iway')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRegulation, setSelectedRegulation] = useState<Regulation | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const handleSelectRegulation = (reg: Regulation) => {
    setSelectedRegulation(reg)
    setDetailOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">法规知识库</h1>
          <p className="text-text-secondary text-sm mt-1">查询和管理企业合规法规</p>
        </div>
        <Button>
          <Upload size={16} className="mr-1" /> 上传法规
        </Button>
      </div>

      <div className="flex gap-6">
        <Card className="w-64 flex-shrink-0">
          <CardHeader>
            <h3 className="font-semibold text-sm">分类</h3>
          </CardHeader>
          <CardContent>
            <CategoryTree
              categories={categories}
              selectedId={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </CardContent>
        </Card>

        <div className="flex-1 space-y-4">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
            <Input
              placeholder="搜索法规（关键词+AI语义搜索）..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockRegulations.map((reg) => (
              <Card
                key={reg.id}
                className="cursor-pointer hover:border-primary/50 transition-colors"
                onClick={() => handleSelectRegulation(reg)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <FileText size={20} className="text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">{reg.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="primary">{reg.category}</Badge>
                        <Badge variant="default">{reg.subcategory}</Badge>
                      </div>
                      <p className="text-text-secondary text-xs mt-2 line-clamp-2">{reg.summary}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-text-secondary">
                        <span>相关任务: {reg.relatedTasks}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <Dialog
        isOpen={detailOpen}
        onClose={() => setDetailOpen(false)}
        title={selectedRegulation?.title}
        className="max-w-2xl"
      >
        {selectedRegulation && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="primary">{selectedRegulation.category}</Badge>
              <Badge variant="default">{selectedRegulation.subcategory}</Badge>
            </div>

            <div>
              <h4 className="text-sm text-text-secondary mb-1">内容摘要</h4>
              <p className="text-sm">{selectedRegulation.summary}</p>
            </div>

            <div>
              <h4 className="text-sm text-text-secondary mb-1">关键词</h4>
              <div className="flex flex-wrap gap-2">
                {selectedRegulation.keywords.map((kw) => (
                  <Badge key={kw} variant="default">{kw}</Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm text-text-secondary mb-1">相关任务</h4>
              <p className="text-sm">{selectedRegulation.relatedTasks} 个合规任务与此法规相关</p>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-border">
              <Button variant="outline" onClick={() => setDetailOpen(false)}>
                关闭
              </Button>
              <Button>
                <LinkIcon size={14} className="mr-1" /> 查看相关任务
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  )
}