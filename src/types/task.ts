export interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Todo' | 'In Progress' | 'Completed';
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface TaskStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  inProgressTasks: number;
  priorityDistribution: {
    Low: number;
    Medium: number;
    High: number;
  };
  completionRate: number;
}
