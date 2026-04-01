import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import {
  Target,
  Clock,
  AlertTriangle,
  ClipboardList,
  FileText,
  BookOpen,
  ArrowRight,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const complianceData = [
  { code: 'G4', name: '员工权益', progress: 85 },
  { code: 'G5', name: '工作时间', progress: 72 },
  { code: 'G6', name: '薪酬福利', progress: 90 },
  { code: 'G7', name: '工作条件', progress: 68 },
  { code: 'G8', name: '管理体系', progress: 78 },
  { code: 'G9', name: '环境保护', progress: 55 },
]

const recentTasks = [
  { id: 1, title: '完成G4员工权益年度审计问卷', dueDate: '2026-04-05', status: 'pending', type: '问卷' },
  { id: 2, title: '上传3月份工资条明细', dueDate: '2026-04-03', status: 'pending', type: '上传' },
  { id: 3, title: '供应商社会责任承诺书签署', dueDate: '2026-04-10', status: 'in_progress', type: '签署' },
  { id: 4, title: '工作环境安全检查报告', dueDate: '2026-04-08', status: 'pending', type: '检查' },
  { id: 5, title: '环保设施运行记录提交', dueDate: '2026-04-12', status: 'pending', type: '提交' },
]

const statusMap: Record<string, { variant: 'warning' | 'primary' | 'success'; label: string }> = {
  pending: { variant: 'warning', label: '待处理' },
  in_progress: { variant: 'primary', label: '进行中' },
  completed: { variant: 'success', label: '已完成' },
}

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">企业合规总览</h1>
          <p className="text-text-secondary text-sm mt-1">让企业合规管理，简单起来。</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Target className="text-primary" size={24} />
              </div>
              <div>
                <p className="text-text-secondary text-sm">合规完成率</p>
                <p className="text-2xl font-bold">75%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-warning/20 flex items-center justify-center">
                <Clock className="text-warning" size={24} />
              </div>
              <div>
                <p className="text-text-secondary text-sm">待办任务数</p>
                <p className="text-2xl font-bold">12</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-danger/20 flex items-center justify-center">
                <AlertTriangle className="text-danger" size={24} />
              </div>
              <div>
                <p className="text-text-secondary text-sm">风险预警数</p>
                <p className="text-2xl font-bold">3</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h2 className="font-semibold">IWAY 各板块合规状态</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            {complianceData.map((item) => (
              <div key={item.code} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>
                    <span className="text-primary font-medium">{item.code}</span>{' '}
                    <span className="text-text-secondary">{item.name}</span>
                  </span>
                  <span className="text-text-secondary">{item.progress}%</span>
                </div>
                <Progress value={item.progress} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <h2 className="font-semibold">本月合规任务</h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/tasks')}>
              查看全部 <ArrowRight size={16} className="ml-1" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentTasks.map((task) => {
              const status = statusMap[task.status]
              return (
                <div
                  key={task.id}
                  className="flex items-center justify-between p-3 bg-background rounded-lg"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium">{task.title}</p>
                    <p className="text-xs text-text-secondary mt-1">截止: {task.dueDate}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={status.variant}>{status.label}</Badge>
                    <Badge variant="default">{task.type}</Badge>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-semibold">快捷操作</h2>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="h-20 flex flex-col gap-2"
              onClick={() => navigate('/questionnaire')}
            >
              <ClipboardList size={24} />
              <span>开始问卷</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col gap-2"
              onClick={() => navigate('/reports')}
            >
              <FileText size={24} />
              <span>生成报告</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col gap-2"
              onClick={() => navigate('/regulations')}
            >
              <BookOpen size={24} />
              <span>查看法规</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}