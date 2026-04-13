import { BookOpen, Calendar, TrendingUp, Award } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const stats = [
  { label: 'Enrolled Courses', value: '5', icon: BookOpen, color: 'blue' },
  { label: 'Attendance Rate', value: '96%', icon: Calendar, color: 'emerald' },
  { label: 'Current GPA', value: '3.85', icon: TrendingUp, color: 'violet' },
  { label: 'Credits Earned', value: '42', icon: Award, color: 'amber' },
];

const performanceData = [
  { month: 'Jan', gpa: 3.6 },
  { month: 'Feb', gpa: 3.7 },
  { month: 'Mar', gpa: 3.8 },
  { month: 'Apr', gpa: 3.75 },
  { month: 'May', gpa: 3.85 },
  { month: 'Jun', gpa: 3.85 },
];

const upcomingClasses = [
  { course: 'Data Structures & Algorithms', time: 'Today, 10:00 AM', room: 'Room 301' },
  { course: 'Database Systems', time: 'Today, 2:00 PM', room: 'Room 205' },
  { course: 'Web Development', time: 'Tomorrow, 11:00 AM', room: 'Room 410' },
];

const recentGrades = [
  { assignment: 'Algorithm Quiz 3', course: 'Data Structures', grade: 'A', score: '95%' },
  { assignment: 'Database Project', course: 'Database Systems', grade: 'A-', score: '92%' },
  { assignment: 'Midterm Exam', course: 'Web Development', grade: 'B+', score: '88%' },
];

const colorMap = {
  blue: 'bg-blue-50 text-blue-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  violet: 'bg-violet-50 text-violet-600',
  amber: 'bg-amber-50 text-amber-600',
};

export default function StudentDashboard() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-2xl mb-1">Dashboard</h1>
        <p className="text-slate-600">Overview of your academic progress</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${colorMap[stat.color as keyof typeof colorMap]}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div className="text-3xl mb-1">{stat.value}</div>
            <div className="text-sm text-slate-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Performance Chart */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6">
        <h3 className="text-lg mb-6">GPA Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#64748b" />
            <YAxis domain={[3.0, 4.0]} stroke="#64748b" />
            <Tooltip />
            <Line type="monotone" dataKey="gpa" stroke="#2563eb" strokeWidth={3} dot={{ fill: '#2563eb', r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Upcoming Classes */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h3 className="text-lg mb-6">Upcoming Classes</h3>
          <div className="space-y-4">
            {upcomingClasses.map((classItem, i) => (
              <div key={i} className="flex items-start gap-4 p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium mb-1">{classItem.course}</p>
                  <p className="text-sm text-slate-600">{classItem.time}</p>
                  <p className="text-sm text-slate-500">{classItem.room}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Grades */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h3 className="text-lg mb-6">Recent Grades</h3>
          <div className="space-y-4">
            {recentGrades.map((grade, i) => (
              <div key={i} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                <div>
                  <p className="font-medium mb-1">{grade.assignment}</p>
                  <p className="text-sm text-slate-600">{grade.course}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl text-blue-600 mb-1">{grade.grade}</div>
                  <p className="text-sm text-slate-500">{grade.score}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
