import { Users, UserCheck, UserX, TrendingUp } from 'lucide-react'

const stats = [
  {
    name: 'Total Employees',
    value: '156',
    change: '+12%',
    changeType: 'increase',
    icon: Users,
  },
  {
    name: 'Active Employees',
    value: '142',
    change: '+5%',
    changeType: 'increase',
    icon: UserCheck,
  },
  {
    name: 'On Leave',
    value: '14',
    change: '-2%',
    changeType: 'decrease',
    icon: UserX,
  },
  {
    name: 'Performance Score',
    value: '94%',
    change: '+8%',
    changeType: 'increase',
    icon: TrendingUp,
  },
]

const recentActivity = [
  {
    id: 1,
    user: 'John Doe',
    action: 'submitted time off request',
    time: '2 hours ago',
  },
  {
    id: 2,
    user: 'Sarah Johnson',
    action: 'completed performance review',
    time: '4 hours ago',
  },
  {
    id: 3,
    user: 'Mike Wilson',
    action: 'updated profile information',
    time: '6 hours ago',
  },
  {
    id: 4,
    user: 'Emily Chen',
    action: 'requested schedule change',
    time: '8 hours ago',
  },
]

export default function Overview() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-surface-500">
          Welcome back! Here's what's happening with your team today.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.name}
              className="relative bg-background border border-border rounded-lg p-6 shadow-sm"
            >
              <dt>
                <div className="absolute bg-brand-500 rounded-md p-3">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <p className="ml-16 text-sm font-medium text-surface-500 truncate">
                  {stat.name}
                </p>
              </dt>
              <dd className="ml-16 flex items-baseline">
                <p className="text-2xl font-semibold text-foreground">{stat.value}</p>
                <p
                  className={`ml-2 flex items-baseline text-sm font-semibold ${
                    stat.changeType === 'increase'
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {stat.change}
                  <span className="ml-1 text-surface-500">from last month</span>
                </p>
              </dd>
            </div>
          )
        })}
      </div>

      {/* Content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-background border border-border rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="text-lg font-medium text-foreground">Recent Activity</h3>
            <p className="text-sm text-surface-500">Latest updates from your team</p>
          </div>
          <div className="divide-y divide-border">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {activity.user}
                    </p>
                    <p className="text-sm text-surface-500">{activity.action}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-surface-500">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="px-6 py-3 bg-surface-50 dark:bg-surface-800 border-t border-border">
            <a
              href="#"
              className="text-sm font-medium text-brand-600 hover:text-brand-500"
              onClick={(e) => e.preventDefault()}
            >
              View all activity →
            </a>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-background border border-border rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="text-lg font-medium text-foreground">Quick Actions</h3>
            <p className="text-sm text-surface-500">Common tasks you might need</p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 gap-4">
              <button className="flex items-center p-4 border border-border rounded-lg hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                <Users className="h-8 w-8 text-brand-500" />
                <div className="ml-4 text-left">
                  <p className="text-sm font-medium text-foreground">Add New Employee</p>
                  <p className="text-sm text-surface-500">Create a new employee profile</p>
                </div>
              </button>
              
              <button className="flex items-center p-4 border border-border rounded-lg hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                <UserCheck className="h-8 w-8 text-brand-500" />
                <div className="ml-4 text-left">
                  <p className="text-sm font-medium text-foreground">Approve Requests</p>
                  <p className="text-sm text-surface-500">Review pending time-off requests</p>
                </div>
              </button>
              
              <button className="flex items-center p-4 border border-border rounded-lg hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                <TrendingUp className="h-8 w-8 text-brand-500" />
                <div className="ml-4 text-left">
                  <p className="text-sm font-medium text-foreground">Generate Report</p>
                  <p className="text-sm text-surface-500">Create monthly performance report</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
