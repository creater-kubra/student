import { Check, X } from 'lucide-react';

const attendanceRecords = [
  {
    course: 'Data Structures & Algorithms',
    total: 24,
    present: 23,
    absent: 1,
    percentage: 96,
  },
  {
    course: 'Database Systems',
    total: 20,
    present: 19,
    absent: 1,
    percentage: 95,
  },
  {
    course: 'Web Development',
    total: 22,
    present: 22,
    absent: 0,
    percentage: 100,
  },
  {
    course: 'Software Engineering',
    total: 26,
    present: 24,
    absent: 2,
    percentage: 92,
  },
  {
    course: 'Computer Networks',
    total: 21,
    present: 20,
    absent: 1,
    percentage: 95,
  },
];

const recentAttendance = [
  { date: '2026-04-13', course: 'Data Structures & Algorithms', status: 'present' },
  { date: '2026-04-13', course: 'Web Development', status: 'present' },
  { date: '2026-04-12', course: 'Database Systems', status: 'present' },
  { date: '2026-04-11', course: 'Software Engineering', status: 'absent' },
  { date: '2026-04-10', course: 'Computer Networks', status: 'present' },
  { date: '2026-04-10', course: 'Data Structures & Algorithms', status: 'present' },
];

export default function StudentAttendance() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl mb-1">Attendance</h1>
        <p className="text-slate-600">Track your attendance across all courses</p>
      </div>

      {/* Overall Stats */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-8">
        <div className="grid grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-slate-600 mb-1">Overall Attendance</p>
            <p className="text-3xl text-blue-600">96%</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 mb-1">Total Classes</p>
            <p className="text-3xl">113</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 mb-1">Present</p>
            <p className="text-3xl text-emerald-600">108</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 mb-1">Absent</p>
            <p className="text-3xl text-red-600">5</p>
          </div>
        </div>
      </div>

      {/* Course-wise Attendance */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mb-8">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-lg">Course-wise Attendance</h3>
        </div>
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm text-slate-600">Course</th>
              <th className="px-6 py-4 text-left text-sm text-slate-600">Total Classes</th>
              <th className="px-6 py-4 text-left text-sm text-slate-600">Present</th>
              <th className="px-6 py-4 text-left text-sm text-slate-600">Absent</th>
              <th className="px-6 py-4 text-left text-sm text-slate-600">Percentage</th>
            </tr>
          </thead>
          <tbody>
            {attendanceRecords.map((record, i) => (
              <tr key={i} className="border-b border-slate-100">
                <td className="px-6 py-4">{record.course}</td>
                <td className="px-6 py-4 text-slate-600">{record.total}</td>
                <td className="px-6 py-4 text-emerald-600">{record.present}</td>
                <td className="px-6 py-4 text-red-600">{record.absent}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 max-w-[120px] h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          record.percentage >= 95
                            ? 'bg-emerald-600'
                            : record.percentage >= 85
                            ? 'bg-amber-600'
                            : 'bg-red-600'
                        }`}
                        style={{ width: `${record.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{record.percentage}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Recent Attendance */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6">
        <h3 className="text-lg mb-6">Recent Attendance</h3>
        <div className="space-y-3">
          {recentAttendance.map((record, i) => (
            <div key={i} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
              <div>
                <p className="font-medium mb-1">{record.course}</p>
                <p className="text-sm text-slate-500">
                  {new Date(record.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                  record.status === 'present'
                    ? 'bg-emerald-50 text-emerald-600'
                    : 'bg-red-50 text-red-600'
                }`}
              >
                {record.status === 'present' ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <X className="w-4 h-4" />
                )}
                <span className="capitalize">{record.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
