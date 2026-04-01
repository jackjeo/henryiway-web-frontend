import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import {
  FileText,
  Plus,
  Download,
  Eye,
  Calendar,
  Building2,
  FileCheck,
  Globe,
  Users,
  ChevronRight,
  ArrowLeft,
  CheckCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Report {
  id: string
  title: string
  type: 'internal' | 'brand' | 'official' | 'customer'
  createdAt: string
  period: string
  status: 'draft' | 'published'
}

const mockReports: Report[] = [
  { id: '1', title: '2026年Q1合规内部审计报告', type: 'internal', createdAt: '2026-04-01', period: '2026 Q1', status: 'published' },
  { id: '2', title: 'G4-G6合规状态品牌方报告', type: 'brand', createdAt: '2026-03-25', period: '2026 Q1', status: 'published' },
  { id: '3', title: '年度社会责任官方申报', type: 'official', createdAt: '2026-03-20', period: '2025年度', status: 'draft' },
  { id: '4', title: '客户合规资质证明', type: 'customer', createdAt: '2026-03-15', period: '永久有效', status: 'published' },
]

const typeConfig: Record<string, { label: string; icon: typeof Building2; variant: 'primary' | 'success' | 'warning' | 'default' }> = {
  internal: { label: '内部', icon: Building2, variant: 'primary' },
  brand: { label: '品牌方', icon: FileCheck, variant: 'success' },
  official: { label: '官方', icon: Globe, variant: 'warning' },
  customer: { label: '客户', icon: Users, variant: 'default' },
}

type WizardStep = 'type' | 'period' | 'items' | 'preview'

export default function Reports() {
  const [filter, setFilter] = useState<string>('all')
  const [wizardOpen, setWizardOpen] = useState(false)
  const [wizardStep, setWizardStep] = useState<WizardStep>('type')
  const [previewOpen, setPreviewOpen] = useState(false)
  const [wizardData, setWizardData] = useState({
    type: '',
    period: '',
    items: [] as string[],
  })

  const filteredReports = filter === 'all'
    ? mockReports
    : mockReports.filter(r => r.type === filter)

  const handleStartWizard = () => {
    setWizardOpen(true)
    setWizardStep('type')
    setWizardData({ type: '', period: '', items: [] })
  }

  const handleNext = () => {
    if (wizardStep === 'type') setWizardStep('period')
    else if (wizardStep === 'period') setWizardStep('items')
    else if (wizardStep === 'items') setWizardStep('preview')
  }

  const handleBack = () => {
    if (wizardStep === 'period') setWizardStep('type')
    else if (wizardStep === 'items') setWizardStep('period')
    else if (wizardStep === 'preview') setWizardStep('items')
  }

  const complianceItems = ['G4 员工权益', 'G5 工作时间', 'G6 薪酬福利', 'G7 工作条件', 'G8 管理体系', 'G9 环境保护']

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">报告</h1>
          <p className="text-text-secondary text-sm mt-1">生成和管理合规报告</p>
        </div>
        <Button onClick={handleStartWizard}>
          <Plus size={16} className="mr-1" /> 创建报告
        </Button>
      </div>

      <div className="flex gap-2">
        {[
          { value: 'all', label: '全部' },
          { value: 'internal', label: '内部' },
          { value: 'brand', label: '品牌方' },
          { value: 'official', label: '官方' },
          { value: 'customer', label: '客户' },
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredReports.map((report) => {
          const config = typeConfig[report.type]
          const Icon = config.icon
          return (
            <Card key={report.id}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate">{report.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant={config.variant}>{config.label}</Badge>
                      <Badge variant={report.status === 'published' ? 'success' : 'warning'}>
                        {report.status === 'published' ? '已发布' : '草稿'}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm text-text-secondary">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} /> {report.period}
                      </span>
                      <span>{report.createdAt}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Button variant="outline" size="sm" onClick={() => setPreviewOpen(true)}>
                        <Eye size={14} className="mr-1" /> 查看
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download size={14} className="mr-1" /> PDF
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download size={14} className="mr-1" /> Word
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Dialog
        isOpen={wizardOpen}
        onClose={() => setWizardOpen(false)}
        title="创建报告向导"
        className="max-w-lg"
      >
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-sm">
            <div className={cn('flex items-center gap-1', wizardStep === 'type' && 'text-primary')}>
              <div className={cn('w-6 h-6 rounded-full flex items-center justify-center', wizardStep === 'type' ? 'bg-primary text-white' : 'bg-border')}>1</div>
              <span>选择类型</span>
            </div>
            <ChevronRight size={14} className="text-text-secondary" />
            <div className={cn('flex items-center gap-1', wizardStep === 'period' && 'text-primary')}>
              <div className={cn('w-6 h-6 rounded-full flex items-center justify-center', wizardStep === 'period' ? 'bg-primary text-white' : 'bg-border')}>2</div>
              <span>时间段</span>
            </div>
            <ChevronRight size={14} className="text-text-secondary" />
            <div className={cn('flex items-center gap-1', wizardStep === 'items' && 'text-primary')}>
              <div className={cn('w-6 h-6 rounded-full flex items-center justify-center', wizardStep === 'items' ? 'bg-primary text-white' : 'bg-border')}>3</div>
              <span>合规项目</span>
            </div>
            <ChevronRight size={14} className="text-text-secondary" />
            <div className={cn('flex items-center gap-1', wizardStep === 'preview' && 'text-primary')}>
              <div className={cn('w-6 h-6 rounded-full flex items-center justify-center', wizardStep === 'preview' ? 'bg-primary text-white' : 'bg-border')}>4</div>
              <span>预览</span>
            </div>
          </div>

          {wizardStep === 'type' && (
            <div className="space-y-3">
              <p className="text-sm text-text-secondary">请选择报告类型：</p>
              {Object.entries(typeConfig).map(([key, config]) => {
                const Icon = config.icon
                return (
                  <button
                    key={key}
                    onClick={() => setWizardData({ ...wizardData, type: key })}
                    className={cn(
                      'w-full p-4 rounded-lg border flex items-center gap-3 transition-colors',
                      wizardData.type === key
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    )}
                  >
                    <Icon size={20} className="text-primary" />
                    <div className="text-left">
                      <p className="font-medium">{config.label}报告</p>
                      <p className="text-xs text-text-secondary">
                        {key === 'internal' && '用于内部合规管理'}
                        {key === 'brand' && '提交给品牌方审核'}
                        {key === 'official' && '官方机构申报使用'}
                        {key === 'customer' && '提供给客户资质证明'}
                      </p>
                    </div>
                    {wizardData.type === key && <CheckCircle size={20} className="text-primary ml-auto" />}
                  </button>
                )
              })}
            </div>
          )}

          {wizardStep === 'period' && (
            <div className="space-y-4">
              <p className="text-sm text-text-secondary">请选择报告时间段：</p>
              <div>
                <label className="block text-sm text-text-secondary mb-1">时间段</label>
                <Select
                  value={wizardData.period}
                  onChange={(e) => setWizardData({ ...wizardData, period: e.target.value })}
                >
                  <option value="">请选择</option>
                  <option value="2026-q1">2026年第一季度</option>
                  <option value="2025-q4">2025年第四季度</option>
                  <option value="2025-h2">2025年下半年</option>
                  <option value="2025">2025年度</option>
                </Select>
              </div>
            </div>
          )}

          {wizardStep === 'items' && (
            <div className="space-y-4">
              <p className="text-sm text-text-secondary">请选择包含的合规项目：</p>
              <div className="space-y-2">
                {complianceItems.map((item) => (
                  <label key={item} className="flex items-center gap-3 p-3 bg-background rounded-lg cursor-pointer hover:bg-border/50">
                    <input
                      type="checkbox"
                      checked={wizardData.items.includes(item)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setWizardData({ ...wizardData, items: [...wizardData.items, item] })
                        } else {
                          setWizardData({ ...wizardData, items: wizardData.items.filter(i => i !== item) })
                        }
                      }}
                      className="rounded border-border"
                    />
                    <span className="text-sm">{item}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {wizardStep === 'preview' && (
            <div className="space-y-4">
              <p className="text-sm text-text-secondary">报告预览：</p>
              <div className="bg-background rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-text-secondary">报告类型：</span>
                  <span>{typeConfig[wizardData.type as keyof typeof typeConfig]?.label || '-'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">时间段：</span>
                  <span>{wizardData.period}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">合规项目：</span>
                  <span>{wizardData.items.length} 个</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between pt-4 border-t border-border">
            <Button variant="outline" onClick={() => wizardStep === 'type' ? setWizardOpen(false) : handleBack()}>
              {wizardStep === 'type' ? '取消' : <><ArrowLeft size={14} className="mr-1" /> 上一步</>}
            </Button>
            <Button onClick={handleNext} disabled={wizardStep === 'type' && !wizardData.type || wizardStep === 'period' && !wizardData.period || wizardStep === 'items' && wizardData.items.length === 0}>
              {wizardStep === 'preview' ? '生成报告' : '下一步'} <ChevronRight size={14} className="ml-1" />
            </Button>
          </div>
        </div>
      </Dialog>

      <Dialog
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="报告预览"
        className="max-w-4xl"
      >
        <div className="bg-background rounded-lg p-8 min-h-96">
          <div className="text-center mb-8">
            <h2 className="text-xl font-bold">亨瑞艾维企业合规管理报告</h2>
            <p className="text-text-secondary mt-1">2026年第一季度合规状态报告</p>
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2 border-b border-border pb-2">一、合规概览</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-card rounded-lg text-center">
                  <p className="text-2xl font-bold text-primary">75%</p>
                  <p className="text-sm text-text-secondary">总体合规率</p>
                </div>
                <div className="p-4 bg-card rounded-lg text-center">
                  <p className="text-2xl font-bold text-warning">12</p>
                  <p className="text-sm text-text-secondary">待整改项</p>
                </div>
                <div className="p-4 bg-card rounded-lg text-center">
                  <p className="text-2xl font-bold text-success">3</p>
                  <p className="text-sm text-text-secondary">已达标项</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-2 border-b border-border pb-2">二、各板块合规状态</h3>
              <div className="space-y-2">
                {['G4 员工权益 85%', 'G5 工作时间 72%', 'G6 薪酬福利 90%', 'G7 工作条件 68%', 'G8 管理体系 78%', 'G9 环境保护 55%'].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="text-sm flex-1">{item.split(' ')[0]}</span>
                    <div className="w-48 h-2 bg-border rounded-full">
                      <div className="h-full bg-primary rounded-full" style={{ width: item.split(' ')[1] }} />
                    </div>
                    <span className="text-sm text-text-secondary w-10">{item.split(' ')[1]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={() => setPreviewOpen(false)}>关闭</Button>
          <Button><Download size={14} className="mr-1" /> 导出PDF</Button>
          <Button variant="outline"><Download size={14} className="mr-1" /> 导出Word</Button>
        </div>
      </Dialog>
    </div>
  )
}