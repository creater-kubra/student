import { TrendingUp, TrendingDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const semesterGrades = [
  {
    course: 'Data Structures & Algorithms',
    code: 'CS301',
    assignments: 95,
    midterm: 92,
    final: 0,
    overall: 93.5,
    grade: 'A',
  },
  {
    course: 'Database Systems',
    code: 'CS402',
    assignments: 88,
    midterm: 90,
    final: 0,
    overall: 89,
    grade: 'A-',
  },
  {
    course: 'Web Development',
    code: 'CS305',
    assignments: 92,
    midterm: 85,
    final: 0,
    overall: 88.5,
    grade: 'B+',
  },
  {
    course: 'Software Engineering',
    code: 'CS401',
    assignments: 85,
    midterm: 88,
    final: 0,
    overall: 86.5,
    grade: 'B+',
  },
  {
    course: 'Computer Networks',
    code: 'CS403',
    assignments: 90,
    midterm: 91,
    final: 0,
    overall: 90.5,
    grade: 'A-',
  },
];

const chartData = semesterGrades.map(course => ({
  name: course.code,
  score: course.overall,
}));

const gradePoints = {
  'A': 4.0,
  'A-': 3.7,
  'B+': 3.3,
  'B': 3.0,
  'B-': 2.7,
};

const currentGPA = (semesterGrades.reduce((acc, course) => acc + gradePoints[course.grade as keyof typeof gradePoints], 0) / semesterGrades.length).toFixed(2);

export default function StudentGrades() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl mb-1">Grades</h1>
        <p className="text-slate-600">View your academic performance and grades</p>
      </div>

      {/* GPA Card */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl p-8 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 mb-2">Current Semester GPA</p>
            <p className="text-5xl mb-4">{currentGPA}</p>
            <div className="flex items-center gap-2 text-blue-100">
              <TrendingUp className="w-5 h-5" />
              <span>+0.15 from last semester</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-blue-100 mb-2">Cumulative GPA</p>
            <p className="text-4xl">3.75</p>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-8">
        <h3 className="text-lg mb-6">Course Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" stroke="#64748b" />
            <YAxis stroke="#64748b" domain={[0, 100]} />
            <Tooltip />
            <Bar dataKey="score" fill="#2563eb" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Grades */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-lg">Course Grades</h3>
        </div>
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm text-slate-600">Course</th>
              <th className="px-6 py-4 text-left text-sm text-slate-600">Assignments</th>
              <th className="px-6 py-4 text-left text-sm text-slate-600">Midterm</th>
              <th className="px-6 py-4 text-left text-sm text-slate-600">Final</th>
              <th className="px-6 py-4 text-left text-sm text-slate-600">Overall</th>
              <th className="px-6 py-4 text-left text-sm text-slate-600">Grade</th>
            </tr>
          </thead>
          <tbody>
            {semesterGrades.map((course, i) => (
              <tr key={i} className="border-b border-slate-100 hover:bg-slate-50 transition">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium">{course.course}</p>
                    <p className="text-sm text-slate-500">{course.code}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{course.assignments}%</td>
                <td className="px-6 py-4 text-slate-600">{course.midterm}%</td>
                <td className="px-6 py-4 text-slate-600">
                  {course.final === 0 ? (
                    <span className="text-slate-400">Pending</span>
                  ) : (
                    `${course.final}%`
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{course.overall}%</span>
                    {course.overall >= 90 ? (
                      <TrendingUp className="w-4 h-4 text-emerald-600" />
                    ) : course.overall < 85 ? (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    ) : null}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-block px-3 py-1 rounded-lg text-sm ${
                    course.grade === 'A'
                      ? 'bg-emerald-50 text-emerald-600'
                      : course.grade === 'A-'
                      ? 'bg-blue-50 text-blue-600'
                      : 'bg-amber-50 text-amber-600'
                  }`}>
                    {course.grade}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
