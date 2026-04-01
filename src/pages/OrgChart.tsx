import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Dialog } from '@/components/ui/dialog'
import { Tabs } from '@/components/ui/tabs'
import {
  Building2,
  Users,
  Briefcase,
  ChevronRight,
  ChevronDown,
  Plus,
  Edit2,
  Trash2,
  UserPlus,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface OrgNode {
  id: string
  name: string
  type: 'group' | 'company' | 'department' | 'position' | 'employee'
  children?: OrgNode[]
  parentId?: string
}

const mockData: OrgNode[] = [
  {
    id: '1',
    name: '亨瑞集团',
    type: 'group',
    children: [
      {
        id: '2',
        name: '上海总部',
        type: 'company',
        children: [
          {
            id: '3',
            name: '人力资源部',
            type: 'department',
            children: [
              { id: '4', name: 'HR总监', type: 'position', children: [] },
              { id: '5', name: '招聘专员', type: 'position', children: [] },
            ],
          },
          {
            id: '6',
            name: '财务部',
            type: 'department',
            children: [
              { id: '7', name: '财务总监', type: 'position', children: [] },
              { id: '8', name: '会计', type: 'position', children: [] },
            ],
          },
          {
            id: '9',
            name: '生产部',
            type: 'department',
            children: [
              { id: '10', name: '生产总监', type: 'position', children: [] },
              { id: '11', name: '车间主管', type: 'position', children: [] },
            ],
          },
        ],
      },
    ],
  },
]

const iconMap: Record<string, typeof Building2> = {
  group: Building2,
  company: Building2,
  department: Users,
  position: Briefcase,
  employee: Users,
}

function OrgTreeNode({ node, level = 0, onSelect }: { node: OrgNode; level?: number; onSelect: (node: OrgNode) => void }) {
  const [expanded, setExpanded] = useState(level < 2)
  const hasChildren = node.children && node.children.length > 0
  const Icon = iconMap[node.type]

  return (
    <div>
      <div
        className={cn(
          'flex items-center gap-2 p-2 hover:bg-border/50 rounded-lg cursor-pointer',
          level === 0 && 'font-semibold'
        )}
        style={{ paddingLeft: `${level * 20 + 8}px` }}
        onClick={() => onSelect(node)}
      >
        {hasChildren && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              setExpanded(!expanded)
            }}
            className="p-0.5"
          >
            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>
        )}
        {!hasChildren && <div className="w-5" />}
        <Icon size={16} className="text-text-secondary" />
        <span className="text-sm flex-1">{node.name}</span>
        <Badge variant="default" className="text-xs">
          {node.type === 'group' && '集团'}
          {node.type === 'company' && '公司'}
          {node.type === 'department' && '部门'}
          {node.type === 'position' && '岗位'}
          {node.type === 'employee' && '员工'}
        </Badge>
      </div>
      {expanded && hasChildren && (
        <div>
          {node.children!.map((child) => (
            <OrgTreeNode key={child.id} node={child} level={level + 1} onSelect={onSelect} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function OrgChart() {
  const [selectedNode, setSelectedNode] = useState<OrgNode | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogType, setDialogType] = useState<'add' | 'edit' | 'employee'>('add')
  const [formData, setFormData] = useState({ name: '', description: '' })

  const handleSelect = (node: OrgNode) => {
    setSelectedNode(node)
  }

  const handleAdd = (type: 'add' | 'edit' | 'employee') => {
    setDialogType(type)
    setFormData({ name: '', description: '' })
    setDialogOpen(true)
  }

  const handleSave = () => {
    setDialogOpen(false)
  }

  const tabs = [
    {
      label: '组织架构',
      value: 'tree',
      content: (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <h2 className="font-semibold">组织架构树</h2>
            <Button size="sm" onClick={() => handleAdd('add')}>
              <Plus size={16} className="mr-1" /> 新增
            </Button>
          </CardHeader>
          <CardContent>
            {mockData.map((node) => (
              <OrgTreeNode key={node.id} node={node} onSelect={handleSelect} />
            ))}
          </CardContent>
        </Card>
      ),
    },
    {
      label: '部门管理',
      value: 'department',
      content: (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <h2 className="font-semibold">部门列表</h2>
            <Button size="sm" onClick={() => handleAdd('add')}>
              <Plus size={16} className="mr-1" /> 新增部门
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {['人力资源部', '财务部', '生产部', '采购部', '质量部'].map((dept) => (
                <div key={dept} className="flex items-center justify-between p-3 bg-background rounded-lg">
                  <div className="flex items-center gap-3">
                    <Users size={18} className="text-text-secondary" />
                    <span>{dept}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit2 size={14} />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 size={14} className="text-danger" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ),
    },
    {
      label: '岗位管理',
      value: 'position',
      content: (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <h2 className="font-semibold">岗位列表</h2>
            <Button size="sm" onClick={() => handleAdd('add')}>
              <Plus size={16} className="mr-1" /> 新增岗位
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {['HR总监', '招聘专员', '财务总监', '会计', '生产总监', '车间主管'].map((pos) => (
                <div key={pos} className="flex items-center justify-between p-3 bg-background rounded-lg">
                  <div className="flex items-center gap-3">
                    <Briefcase size={18} className="text-text-secondary" />
                    <span>{pos}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit2 size={14} />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 size={14} className="text-danger" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ),
    },
    {
      label: '人员管理',
      value: 'employee',
      content: (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <h2 className="font-semibold">员工列表</h2>
            <Button size="sm" onClick={() => handleAdd('employee')}>
              <UserPlus size={16} className="mr-1" /> 添加员工
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {[
                { name: '张明', dept: '人力资源部', pos: 'HR总监' },
                { name: '李华', dept: '财务部', pos: '财务总监' },
                { name: '王强', dept: '生产部', pos: '生产总监' },
              ].map((emp) => (
                <div key={emp.name} className="flex items-center justify-between p-3 bg-background rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm">
                      {emp.name[0]}
                    </div>
                    <div>
                      <p className="font-medium">{emp.name}</p>
                      <p className="text-xs text-text-secondary">{emp.dept} - {emp.pos}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit2 size={14} />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 size={14} className="text-danger" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">组织架构</h1>
        <p className="text-text-secondary text-sm mt-1">管理集团、公司、部门、岗位及人员</p>
      </div>

      <Tabs tabs={tabs} defaultValue="tree" />

      {selectedNode && (
        <Card>
          <CardHeader>
            <h3 className="font-semibold">选中节点详情</h3>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-text-secondary text-sm">名称</p>
                <p className="font-medium">{selectedNode.name}</p>
              </div>
              <div>
                <p className="text-text-secondary text-sm">类型</p>
                <p className="font-medium">{selectedNode.type}</p>
              </div>
              <div>
                <p className="text-text-secondary text-sm">ID</p>
                <p className="font-medium">{selectedNode.id}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Dialog
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title={
          dialogType === 'add' ? '新增' :
          dialogType === 'employee' ? '添加员工' : '编辑'
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-text-secondary mb-1">名称</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="请输入名称"
            />
          </div>
          {dialogType === 'employee' && (
            <>
              <div>
                <label className="block text-sm text-text-secondary mb-1">部门</label>
                <Input placeholder="请选择部门" />
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1">岗位</label>
                <Input placeholder="请选择岗位" />
              </div>
            </>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={handleSave}>保存</Button>
          </div>
        </div>
      </Dialog>
    </div>
  )
}