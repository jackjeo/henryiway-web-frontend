import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  ClipboardList,
  ArrowRight,
  ArrowLeft,
  Camera,
  Upload,
  CheckCircle,
  FileText,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Question {
  id: number
  type: 'single' | 'multiple' | 'text' | 'boolean' | 'photo'
  title: string
  options?: string[]
  required: boolean
}

const mockQuestions: Question[] = [
  { id: 1, type: 'single', title: '贵公司是否为员工缴纳社会保险？', options: ['全部缴纳', '部分缴纳', '未缴纳', '不清楚'], required: true },
  { id: 2, type: 'single', title: '员工平均每周工作时间是多少？', options: ['40小时以下', '40-44小时', '44-50小时', '50小时以上'], required: true },
  { id: 3, type: 'multiple', title: '以下哪些福利待遇贵公司有提供？（多选）', options: ['带薪年假', '年终奖金', '员工体检', '节日福利', '股票期权'], required: false },
  { id: 4, type: 'boolean', title: '工作场所是否配备紧急医疗设备？', required: true },
  { id: 5, type: 'text', title: '请描述贵公司的环保措施：', required: false },
  { id: 6, type: 'photo', title: '请上传工厂大门及车间照片：', required: true },
]

const matchedRegulations = [
  { id: '1', title: 'G4-员工权益保护条例', matchRate: 95 },
  { id: '2', title: 'G5-工作时间管理规定', matchRate: 88 },
  { id: '3', title: 'G6-薪酬福利标准', matchRate: 82 },
  { id: '4', title: 'G7-工作环境安全要求', matchRate: 76 },
]

type Step = 'intro' | 'questionnaire' | 'complete'

export default function Questionnaire() {
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('intro')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, any>>({})

  const question = mockQuestions[currentQuestion]
  const totalQuestions = mockQuestions.length
  const progress = ((currentQuestion + 1) / totalQuestions) * 100

  const handleAnswer = (answer: any) => {
    setAnswers({ ...answers, [question.id]: answer })
  }

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setStep('complete')
    }
  }

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    } else {
      setStep('intro')
    }
  }

  if (step === 'intro') {
    return (
      <div className="max-w-2xl mx-auto py-12">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <ClipboardList size={40} className="text-primary" />
            </div>
            <h1 className="text-2xl font-bold mb-2">AI 合规问卷</h1>
            <p className="text-text-secondary mb-6">
              通过AI驱动的问卷，快速评估企业合规状况，获取个性化合规画像
            </p>
            <div className="bg-background rounded-lg p-4 mb-6 text-left">
              <h3 className="font-medium mb-2">问卷说明：</h3>
              <ul className="text-sm text-text-secondary space-y-1">
                <li>• 共 {totalQuestions} 道题目，预计用时 5-10 分钟</li>
                <li>• 涵盖 G4-G9 各板块合规要点</li>
                <li>• 部分题目需要上传证明材料</li>
                <li>• 完成后可获取合规画像报告</li>
              </ul>
            </div>
            <div className="flex justify-center gap-4">
              <Button variant="outline" onClick={() => navigate('/dashboard')}>
                返回首页
              </Button>
              <Button onClick={() => setStep('questionnaire')}>
                开始问卷 <ArrowRight size={16} className="ml-1" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (step === 'questionnaire') {
    return (
      <div className="max-w-3xl mx-auto py-8">
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm text-text-secondary mb-2">
            <span>已答 {currentQuestion + 1} 题 / 共 {totalQuestions} 题</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} />
        </div>

        <Card>
          <CardContent className="p-8">
            <div className="mb-6">
              <Badge variant={question.required ? 'danger' : 'default'} className="mb-2">
                {question.required ? '必答题' : '选答题'}
              </Badge>
              <h2 className="text-xl font-semibold">{question.title}</h2>
            </div>

            {question.type === 'single' && question.options && (
              <div className="space-y-3">
                {question.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option)}
                    className={cn(
                      'w-full p-4 rounded-lg border text-left transition-colors',
                      answers[question.id] === option
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border hover:border-primary/50'
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {question.type === 'multiple' && question.options && (
              <div className="space-y-3">
                {question.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      const current = answers[question.id] || []
                      const newAnswer = current.includes(option)
                        ? current.filter((i: string) => i !== option)
                        : [...current, option]
                      handleAnswer(newAnswer)
                    }}
                    className={cn(
                      'w-full p-4 rounded-lg border text-left transition-colors flex items-center gap-3',
                      (answers[question.id] || []).includes(option)
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border hover:border-primary/50'
                    )}
                  >
                    <div className={cn(
                      'w-5 h-5 rounded border flex items-center justify-center',
                      (answers[question.id] || []).includes(option)
                        ? 'border-primary bg-primary'
                        : 'border-border'
                    )}>
                      {(answers[question.id] || []).includes(option) && (
                        <CheckCircle size={14} />
                      )}
                    </div>
                    {option}
                  </button>
                ))}
              </div>
            )}

            {question.type === 'text' && (
              <textarea
                value={answers[question.id] || ''}
                onChange={(e) => handleAnswer(e.target.value)}
                placeholder="请输入您的回答..."
                className="w-full h-32 p-3 bg-background border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            )}

            {question.type === 'boolean' && (
              <div className="flex gap-4">
                <button
                  onClick={() => handleAnswer('是')}
                  className={cn(
                    'flex-1 p-6 rounded-lg border text-center transition-colors',
                    answers[question.id] === '是'
                      ? 'border-success bg-success/10 text-success'
                      : 'border-border hover:border-primary/50'
                  )}
                >
                  <CheckCircle size={32} className="mx-auto mb-2" />
                  <span className="font-medium">是</span>
                </button>
                <button
                  onClick={() => handleAnswer('否')}
                  className={cn(
                    'flex-1 p-6 rounded-lg border text-center transition-colors',
                    answers[question.id] === '否'
                      ? 'border-danger bg-danger/10 text-danger'
                      : 'border-border hover:border-primary/50'
                  )}
                >
                  <X size={32} className="mx-auto mb-2" />
                  <span className="font-medium">否</span>
                </button>
              </div>
            )}

            {question.type === 'photo' && (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Camera size={48} className="mx-auto mb-3 text-text-secondary" />
                  <p className="text-text-secondary mb-2">点击上传或拖拽文件到此处</p>
                  <p className="text-xs text-text-secondary">支持 JPG、PNG 格式</p>
                </div>
                {answers[question.id] && (
                  <div className="flex items-center gap-2 p-3 bg-background rounded-lg">
                    <CheckCircle size={18} className="text-success" />
                    <span className="text-sm">已上传: {answers[question.id].name}</span>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-between mt-8">
              <Button variant="outline" onClick={handlePrev}>
                <ArrowLeft size={16} className="mr-1" /> 上一题
              </Button>
              <Button onClick={handleNext} disabled={question.required && !answers[question.id]}>
                {currentQuestion < totalQuestions - 1 ? '下一题' : '完成问卷'} <ArrowRight size={16} className="ml-1" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (step === 'complete') {
    return (
      <div className="max-w-2xl mx-auto py-12">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-success/10 flex items-center justify-center">
              <CheckCircle size={40} className="text-success" />
            </div>
            <h1 className="text-2xl font-bold mb-2">问卷完成！</h1>
            <p className="text-text-secondary mb-6">
              已收到您的合规问卷，AI正在分析您的合规画像...
            </p>

            <div className="bg-background rounded-lg p-6 text-left mb-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <FileText size={18} /> 匹配到的法规
              </h3>
              <div className="space-y-3">
                {matchedRegulations.map((reg) => (
                  <div key={reg.id} className="flex items-center justify-between">
                    <span className="text-sm">{reg.title}</span>
                    <Badge variant="success">{reg.matchRate}% 匹配</Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <Button variant="outline" onClick={() => navigate('/regulations')}>
                查看详情
              </Button>
              <Button onClick={() => navigate('/reports')}>
                生成报告 <ArrowRight size={16} className="ml-1" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return null
}