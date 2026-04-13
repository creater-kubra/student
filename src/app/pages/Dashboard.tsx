import { Users, BookOpen, TrendingUp, UserCheck } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const stats = [
  { label: 'Total Students', value: '2,847', change: '+12%', icon: Users, color: 'blue' },
  { label: 'Active Courses', value: '42', change: '+3', icon: BookOpen, color: 'emerald' },
  { label: 'Attendance Rate', value: '94.2%', change: '+2.1%', icon: UserCheck, color: 'violet' },
  { label: 'Avg Performance', value: '87.5%', change: '+5.3%', icon: TrendingUp, color: 'amber' },
];

const attendanceData = [
  { month: 'Jan', rate: 91 },
  { month: 'Feb', rate: 89 },
  { month: 'Mar', rate: 93 },
  { month: 'Apr', rate: 92 },
  { month: 'May', rate: 95 },
  { month: 'Jun', rate: 94 },
];

const enrollmentData = [
  { course: 'Computer Science', students: 487 },
  { course: 'Business Admin', students: 423 },
  { course: 'Engineering', students: 356 },
  { course: 'Arts', students: 289 },
  { course: 'Medicine', students: 312 },
];

const colorMap = {
  blue: 'bg-blue-50 text-blue-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  violet: 'bg-violet-50 text-violet-600',
  amber: 'bg-amber-50 text-amber-600',
};

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-2xl mb-1">Dashboard</h1>
        <p className="text-slate-600">Overview of your institution's key metrics</p>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorMap[stat.color as keyof typeof colorMap]}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-sm text-emerald-600">{stat.change}</span>
            </div>
            <div className="text-3xl mb-1">{stat.value}</div>
            <div className="text-sm text-slate-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h3 className="text-lg mb-6">Attendance Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Line type="monotone" dataKey="rate" stroke="#2563eb" strokeWidth={3} dot={{ fill: '#2563eb', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h3 className="text-lg mb-6">Enrollment by Course</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={enrollmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="course" stroke="#64748b" tick={{ fontSize: 12 }} angle={-15} textAnchor="end" height={80} />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Bar dataKey="students" fill="#2563eb" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6">
        <h3 className="text-lg mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {[
            { action: 'New student enrolled', name: 'Sarah Johnson', time: '5 minutes ago' },
            { action: 'Course completed', name: 'Michael Chen', time: '23 minutes ago' },
            { action: 'Attendance marked', name: 'Computer Science 101', time: '1 hour ago' },
            { action: 'Report generated', name: 'Monthly Performance', time: '2 hours ago' },
          ].map((activity, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
              <div>
                <p className="text-sm">{activity.action}</p>
                <p className="text-sm text-slate-500">{activity.name}</p>
              </div>
              <span className="text-xs text-slate-400">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
