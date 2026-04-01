import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog } from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import {
  Clock,
  Camera,
  Upload,
  FileText,
  CheckCircle,
  AlertTriangle,
  Calendar,
  User,
  Link as LinkIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Task {
  id: string
  title: string
  type: '问卷' | '上传' | '签署' | '检查' | '提交'
  status: 'pending' | 'in_progress' | 'completed' | 'overdue'
  dueDate: string
  assignee: string
  description: string
  instructions: string[]
  records: { time: string; action: string }[]
}

const mockTasks: Task[] = [
  {
    id: '1',
    title: '完成G4员工权益年度审计问卷',
    type: '问卷',
    status: 'pending',
    dueDate: '2026-04-05',
    assignee: '张明',
    description: '根据IWAY6.0 G4标准，完成员工权益相关的合规问卷调查',
    instructions: ['仔细阅读每道题目', '如实填写相关信息', '上传相关证明材料'],
    records: [],
  },
  {
    id: '2',
    title: '上传3月份工资条明细',
    type: '上传',
    status: 'in_progress',
    dueDate: '2026-04-03',
    assignee: '李华',
    description: '上传3月份员工工资条及银行转账记录',
    instructions: ['确保工资条清晰可读', '包含所有员工信息', '汇总成Excel格式'],
    records: [
      { time: '2026-04-01 10:00', action: '开始整理工资数据' },
    ],
  },
  {
    id: '3',
    title: '供应商社会责任承诺书签署',
    type: '签署',
    status: 'pending',
    dueDate: '2026-04-10',
    assignee: '王强',
    description: '与主要供应商签署社会责任承诺书',
    instructions: ['联系供应商负责人', '确认承诺书内容', '获取签章版本'],
    records: [],
  },
  {
    id: '4',
    title: '工作环境安全检查报告',
    type: '检查',
    status: 'completed',
    dueDate: '2026-04-01',
    assignee: '赵丽',
    description: '对生产车间进行安全检查并提交报告',
    instructions: ['检查消防设施', '评估通风系统', '记录安全隐患'],
    records: [
      { time: '2026-03-28 09:00', action: '完成现场检查' },
      { time: '2026-03-29 14:00', action: '提交检查报告' },
      { time: '2026-03-30 10:00', action: '审核通过' },
    ],
  },
  {
    id: '5',
    title: '环保设施运行记录提交',
    type: '提交',
    status: 'overdue',
    dueDate: '2026-03-25',
    assignee: '孙伟',
    description: '提交污水处理设施和废气处理设备的运行记录',
    instructions: ['汇总设备运行数据', '包含能耗记录', '附上维护保养记录'],
    records: [],
  },
]

const statusConfig: Record<string, { variant: 'warning' | 'primary' | 'success' | 'danger'; label: string; icon: typeof Clock }> = {
  pending: { variant: 'warning', label: '待处理', icon: Clock },
  in_progress: { variant: 'primary', label: '进行中', icon: Clock },
  completed: { variant: 'success', label: '已完成', icon: CheckCircle },
  overdue: { variant: 'danger', label: '已逾期', icon: AlertTriangle },
}

const typeConfig: Record<string, { icon: typeof FileText; color: string }> = {
  问卷: { icon: FileText, color: 'text-primary' },
  上传: { icon: Upload, color: 'text-warning' },
  签署: { icon: FileText, color: 'text-success' },
  检查: { icon: CheckCircle, color: 'text-primary' },
  提交: { icon: Upload, color: 'text-warning' },
}

export default function Tasks() {
  const [filter, setFilter] = useState<string>('all')
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const filteredTasks = filter === 'all'
    ? mockTasks
    : mockTasks.filter(t => t.status === filter)

  const handleViewDetail = (task: Task) => {
    setSelectedTask(task)
    setDetailOpen(true)
  }

  const getActionIcon = (type: string) => {
    const config = typeConfig[type]
    const Icon = config.icon
    return <Icon size={16} className={config.color} />
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">合规任务</h1>
        <p className="text-text-secondary text-sm mt-1">管理和跟踪企业合规任务</p>
      </div>

      <div className="flex gap-2">
        {[
          { value: 'all', label: '全部' },
          { value: 'pending', label: '待处理' },
          { value: 'in_progress', label: '进行中' },
          { value: 'completed', label: '已完成' },
          { value: 'overdue', label: '已逾期' },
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
        {filteredTasks.map((task) => {
          const status = statusConfig[task.status]
          const StatusIcon = status.icon
          return (
            <Card
              key={task.id}
              className="cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => handleViewDetail(task)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {getActionIcon(task.type)}
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </div>
                  <Badge variant="default">{task.type}</Badge>
                </div>
                <h3 className="font-medium mb-2">{task.title}</h3>
                <div className="flex items-center gap-4 text-sm text-text-secondary">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {task.dueDate}
                  </span>
                  <span className="flex items-center gap-1">
                    <User size={14} /> {task.assignee}
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Dialog
        isOpen={detailOpen}
        onClose={() => setDetailOpen(false)}
        title={selectedTask?.title}
        className="max-w-lg"
      >
        {selectedTask && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant={statusConfig[selectedTask.status].variant}>
                {statusConfig[selectedTask.status].label}
              </Badge>
              <Badge variant="default">{selectedTask.type}</Badge>
            </div>

            <div>
              <h4 className="text-sm text-text-secondary mb-1">任务描述</h4>
              <p className="text-sm">{selectedTask.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm text-text-secondary mb-1">截止日期</h4>
                <p className="text-sm font-medium">{selectedTask.dueDate}</p>
              </div>
              <div>
                <h4 className="text-sm text-text-secondary mb-1">责任人</h4>
                <p className="text-sm font-medium">{selectedTask.assignee}</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm text-text-secondary mb-1">操作指引</h4>
              <ul className="text-sm space-y-1">
                {selectedTask.instructions.map((inst, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-primary">{idx + 1}.</span>
                    {inst}
                  </li>
                ))}
              </ul>
            </div>

            {selectedTask.records.length > 0 && (
              <div>
                <h4 className="text-sm text-text-secondary mb-2">执行记录</h4>
                <div className="space-y-2">
                  {selectedTask.records.map((record, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-sm">
                      <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                      <div>
                        <p>{record.action}</p>
                        <p className="text-text-secondary text-xs">{record.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-4 border-t border-border">
              <Button variant="outline" onClick={() => setDetailOpen(false)}>
                关闭
              </Button>
              {selectedTask.status !== 'completed' && (
                <Button>
                  {selectedTask.type === '问卷' && '开始答题'}
                  {selectedTask.type === '上传' && <><Upload size={14} className="mr-1" /> 上传文件</>}
                  {selectedTask.type === '签署' && '签署文件'}
                  {selectedTask.type === '检查' && '拍照记录'}
                  {selectedTask.type === '提交' && '提交任务'}
                </Button>
              )}
            </div>
          </div>
        )}
      </Dialog>
    </div>
  )
}