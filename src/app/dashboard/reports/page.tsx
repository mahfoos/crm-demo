'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CheckSquare, Users, UserPlus, TrendingUp, Target, Clock } from 'lucide-react'

interface ReportStats {
  totalTasks: number
  completedTasks: number
  pendingTasks: number
  totalTeams: number
  totalLeads: number
  wonLeads: number
  lostLeads: number
  activeLeads: number
}

export default function ReportsPage() {
  const [stats, setStats] = useState<ReportStats>({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    totalTeams: 0,
    totalLeads: 0,
    wonLeads: 0,
    lostLeads: 0,
    activeLeads: 0,
  })
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('all')

  const supabase = createClient()

  useEffect(() => {
    fetchReportData()
  }, [timeRange])

  const fetchReportData = async () => {
    setLoading(true)
    try {
      const { data: tasks } = await supabase.from('tasks').select('status')
      const { data: teams } = await supabase.from('teams').select('id')
      const { data: leads } = await supabase.from('leads').select('status')

      setStats({
        totalTasks: tasks?.length || 0,
        completedTasks: tasks?.filter((t) => t.status === 'completed').length || 0,
        pendingTasks: tasks?.filter((t) => t.status === 'pending').length || 0,
        totalTeams: teams?.length || 0,
        totalLeads: leads?.length || 0,
        wonLeads: leads?.filter((l) => l.status === 'won').length || 0,
        lostLeads: leads?.filter((l) => l.status === 'lost').length || 0,
        activeLeads:
          leads?.filter(
            (l) =>
              ['new', 'contacted', 'qualified', 'proposal', 'negotiation'].includes(
                l.status
              )
          ).length || 0,
      })
    } catch (error) {
      console.error('Failed to fetch report data')
    } finally {
      setLoading(false)
    }
  }

  const taskCompletionRate =
    stats.totalTasks > 0
      ? Math.round((stats.completedTasks / stats.totalTasks) * 100)
      : 0

  const leadConversionRate =
    stats.totalLeads > 0
      ? Math.round((stats.wonLeads / stats.totalLeads) * 100)
      : 0

  const reportCards = [
    {
      title: 'Total Tasks',
      value: stats.totalTasks,
      icon: CheckSquare,
      description: `${stats.completedTasks} completed, ${stats.pendingTasks} pending`,
      color: 'text-blue-600',
    },
    {
      title: 'Task Completion',
      value: `${taskCompletionRate}%`,
      icon: Target,
      description: `${stats.completedTasks} of ${stats.totalTasks} tasks`,
      color: 'text-green-600',
    },
    {
      title: 'Total Teams',
      value: stats.totalTeams,
      icon: Users,
      description: 'Active teams',
      color: 'text-purple-600',
    },
    {
      title: 'Total Leads',
      value: stats.totalLeads,
      icon: UserPlus,
      description: `${stats.activeLeads} active leads`,
      color: 'text-orange-600',
    },
    {
      title: 'Lead Conversion',
      value: `${leadConversionRate}%`,
      icon: TrendingUp,
      description: `${stats.wonLeads} won, ${stats.lostLeads} lost`,
      color: 'text-teal-600',
    },
    {
      title: 'Active Pipeline',
      value: stats.activeLeads,
      icon: Clock,
      description: 'Leads in progress',
      color: 'text-pink-600',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reports & Analytics</h1>
          <p className="text-gray-600">View your CRM performance metrics</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Time</SelectItem>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="quarter">This Quarter</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <p className="text-gray-600">Loading reports...</p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reportCards.map((card) => {
              const Icon = card.icon
              return (
                <Card key={card.title}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {card.title}
                    </CardTitle>
                    <Icon className={`h-4 w-4 ${card.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{card.value}</div>
                    <p className="text-xs text-gray-600">{card.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Task Status Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span>Completed</span>
                      <span className="font-medium">{stats.completedTasks}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div
                        className="h-2 rounded-full bg-green-500"
                        style={{
                          width: `${
                            stats.totalTasks > 0
                              ? (stats.completedTasks / stats.totalTasks) * 100
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span>Pending</span>
                      <span className="font-medium">{stats.pendingTasks}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div
                        className="h-2 rounded-full bg-yellow-500"
                        style={{
                          width: `${
                            stats.totalTasks > 0
                              ? (stats.pendingTasks / stats.totalTasks) * 100
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Lead Status Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span>Won</span>
                      <span className="font-medium">{stats.wonLeads}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div
                        className="h-2 rounded-full bg-green-500"
                        style={{
                          width: `${
                            stats.totalLeads > 0
                              ? (stats.wonLeads / stats.totalLeads) * 100
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span>Active</span>
                      <span className="font-medium">{stats.activeLeads}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div
                        className="h-2 rounded-full bg-blue-500"
                        style={{
                          width: `${
                            stats.totalLeads > 0
                              ? (stats.activeLeads / stats.totalLeads) * 100
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span>Lost</span>
                      <span className="font-medium">{stats.lostLeads}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div
                        className="h-2 rounded-full bg-red-500"
                        style={{
                          width: `${
                            stats.totalLeads > 0
                              ? (stats.lostLeads / stats.totalLeads) * 100
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Performance Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <span className="text-sm font-medium">Overall Efficiency</span>
                  <span className="text-sm text-gray-600">
                    {Math.round((taskCompletionRate + leadConversionRate) / 2)}%
                  </span>
                </div>
                <div className="flex items-center justify-between border-b pb-2">
                  <span className="text-sm font-medium">Task Completion Rate</span>
                  <span className="text-sm text-gray-600">{taskCompletionRate}%</span>
                </div>
                <div className="flex items-center justify-between border-b pb-2">
                  <span className="text-sm font-medium">Lead Conversion Rate</span>
                  <span className="text-sm text-gray-600">{leadConversionRate}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Active Teams</span>
                  <span className="text-sm text-gray-600">{stats.totalTeams}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
