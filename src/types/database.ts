export interface Task {
  id: string
  title: string
  description?: string
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  assigned_to?: string
  created_by?: string
  due_date?: string
  created_at: string
  updated_at: string
}

export interface Team {
  id: string
  name: string
  description?: string
  leader_id?: string
  created_at: string
  updated_at: string
}

export interface TeamMember {
  id: string
  team_id: string
  user_id: string
  role?: string
  joined_at: string
}

export interface Lead {
  id: string
  first_name: string
  last_name: string
  email: string
  phone?: string
  country_code?: string
  company?: string
  status: 'new' | 'contacted' | 'qualified' | 'proposal' | 'negotiation' | 'won' | 'lost'
  source?: string
  assigned_to?: string
  created_by?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface ActivityLog {
  id: string
  user_id?: string
  action: string
  entity_type?: string
  entity_id?: string
  details?: Record<string, any>
  created_at: string
}

export interface UserProfile {
  id: string
  full_name?: string
  avatar_url?: string
  role: 'admin' | 'manager' | 'member'
  created_at: string
  updated_at: string
}
