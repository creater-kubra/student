import { Download, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const performanceData = [
  { month: 'Jan', score: 78 },
  { month: 'Feb', score: 82 },
  { month: 'Mar', score: 85 },
  { month: 'Apr', score: 87 },
  { month: 'May', score: 91 },
  { month: 'Jun', score: 89 },
];

const coursePerformance = [
  { course: 'Computer Science', average: 87 },
  { course: 'Business Admin', average: 82 },
  { course: 'Engineering', average: 85 },
  { course: 'Arts', average: 79 },
  { course: 'Medicine', average: 91 },
];

const gradeDistribution = [
  { grade: 'A', count: 342 },
  { grade: 'B', count: 487 },
  { grade: 'C', count: 298 },
  { grade: 'D', count: 123 },
  { grade: 'F', count: 45 },
];

const COLORS = ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#dbeafe'];

const reportTypes = [
  { name: 'Student Performance Report', description: 'Comprehensive performance metrics', format: 'PDF' },
  { name: 'Attendance Summary', description: 'Monthly attendance statistics', format: 'Excel' },
  { name: 'Course Enrollment Report', description: 'Enrollment trends and numbers', format: 'PDF' },
  { name: 'Grade Distribution', description: 'Grade breakdown by course', format: 'Excel' },
];

export default function Reports() {
  const handleDownload = (reportName: string, format: string) => {
    alert(`Downloading ${reportName} as ${format}...`);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl mb-1">Reports</h1>
        <p className="text-slate-600">View analytics and download reports</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">Average Performance</p>
              <p className="text-3xl">87.2%</p>
            </div>
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          <p className="text-sm text-emerald-600">+5.3% from last month</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">Pass Rate</p>
              <p className="text-3xl">96.5%</p>
            </div>
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          <p className="text-sm text-blue-600">+2.1% from last month</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">Dropout Rate</p>
              <p className="text-3xl">1.8%</p>
            </div>
            <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
              <TrendingDown className="w-6 h-6" />
            </div>
          </div>
          <p className="text-sm text-emerald-600">-0.5% from last month</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h3 className="text-lg mb-6">Performance Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={3} dot={{ fill: '#2563eb', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h3 className="text-lg mb-6">Course Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={coursePerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="course" stroke="#64748b" tick={{ fontSize: 12 }} angle={-15} textAnchor="end" height={80} />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Bar dataKey="average" fill="#2563eb" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Grade Distribution */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h3 className="text-lg mb-6">Grade Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={gradeDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ grade, percent }) => `${grade}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {gradeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Downloadable Reports */}
        <div className="col-span-2 bg-white border border-slate-200 rounded-2xl p-6">
          <h3 className="text-lg mb-6">Download Reports</h3>
          <div className="space-y-3">
            {reportTypes.map((report) => (
              <div key={report.name} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition">
                <div>
                  <p className="font-medium mb-1">{report.name}</p>
                  <p className="text-sm text-slate-500">{report.description}</p>
                </div>
                <button
                  onClick={() => handleDownload(report.name, report.format)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  <Download className="w-4 h-4" />
                  {report.format}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
