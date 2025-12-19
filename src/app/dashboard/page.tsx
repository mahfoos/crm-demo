'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckSquare, Users, UserPlus, TrendingUp } from 'lucide-react'

export default function DashboardPage() {
  const router = useRouter()
  const supabase = createClient()

  const [stats, setStats] = useState({
    totalTasks: 0,
    pendingTasks: 0,
    totalTeams: 0,
    totalLeads: 0,
    wonLeads: 0,
  })
  const [loading, setLoading] = useState(true)
  const [recentActivity, setRecentActivity] = useState<any[]>([])

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [tasksRes, teamsRes, leadsRes, activityRes] = await Promise.all([
        supabase.from('tasks').select('status', { count: 'exact' }),
        supabase.from('teams').select('id', { count: 'exact' }),
        supabase.from('leads').select('status', { count: 'exact' }),
        supabase
          .from('activity_logs')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(3),
      ])

      const totalTasks = tasksRes.count || 0
      const pendingTasks =
        tasksRes.data?.filter((t) => t.status === 'pending').length || 0
      const totalTeams = teamsRes.count || 0
      const totalLeads = leadsRes.count || 0
      const wonLeads = leadsRes.data?.filter((l) => l.status === 'won').length || 0

      setStats({
        totalTasks,
        pendingTasks,
        totalTeams,
        totalLeads,
        wonLeads,
      })

      setRecentActivity(activityRes.data || [])
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const conversionRate =
    stats.totalLeads > 0
      ? Math.round((stats.wonLeads / stats.totalLeads) * 100)
      : 0

  const statCards = [
    {
      title: 'Total Tasks',
      value: stats.totalTasks.toString(),
      icon: CheckSquare,
      description: `${stats.pendingTasks} pending`,
      color: 'text-blue-600',
      href: '/dashboard/tasks',
    },
    {
      title: 'Team Members',
      value: stats.totalTeams.toString(),
      icon: Users,
      description: 'Active teams',
      color: 'text-green-600',
      href: '/dashboard/teams',
    },
    {
      title: 'Active Leads',
      value: stats.totalLeads.toString(),
      icon: UserPlus,
      description: `${stats.wonLeads} won`,
      color: 'text-purple-600',
      href: '/dashboard/leads',
    },
    {
      title: 'Conversion Rate',
      value: `${conversionRate}%`,
      icon: TrendingUp,
      description: `${stats.wonLeads} of ${stats.totalLeads} leads`,
      color: 'text-orange-600',
      href: '/dashboard/reports',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's an overview of your CRM.</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat) => {
            const Icon = stat.icon
            return (
              <Card
                key={stat.title}
                className="cursor-pointer transition-all hover:shadow-lg hover:scale-105"
                onClick={() => router.push(stat.href)}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-gray-600">{stat.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {recentActivity.length === 0 ? (
              <p className="text-sm text-gray-500">No recent activity yet. Start by creating tasks, teams, or leads!</p>
            ) : (
              <div className="space-y-4">
                {recentActivity.map((activity, index) => {
                  const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500']
                  const color = colors[index % colors.length]
                  const timeAgo = new Date(activity.created_at).toLocaleString()

                  return (
                    <div key={activity.id} className="flex items-center gap-4">
                      <div className={`h-2 w-2 rounded-full ${color}`}></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-gray-600">{timeAgo}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <button
                onClick={() => router.push('/dashboard/tasks')}
                className="w-full rounded-lg border border-gray-200 p-3 text-left transition-colors hover:bg-gray-50 hover:border-gray-300"
              >
                <p className="font-medium">Create New Task</p>
                <p className="text-xs text-gray-600">Add a task to your list</p>
              </button>
              <button
                onClick={() => router.push('/dashboard/teams')}
                className="w-full rounded-lg border border-gray-200 p-3 text-left transition-colors hover:bg-gray-50 hover:border-gray-300"
              >
                <p className="font-medium">Add Team Member</p>
                <p className="text-xs text-gray-600">Invite someone to your team</p>
              </button>
              <button
                onClick={() => router.push('/dashboard/leads')}
                className="w-full rounded-lg border border-gray-200 p-3 text-left transition-colors hover:bg-gray-50 hover:border-gray-300"
              >
                <p className="font-medium">Import Leads</p>
                <p className="text-xs text-gray-600">Upload leads from CSV</p>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
