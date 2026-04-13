import { useState } from 'react';
import { ChevronLeft, ChevronRight, Check, X } from 'lucide-react';

const courses = ['Computer Science 101', 'Business Admin 201', 'Engineering 405', 'Arts 102', 'Medicine 101'];

const students = [
  { id: 1, name: 'Alice Johnson', rollNo: 'CS2024001' },
  { id: 2, name: 'Bob Smith', rollNo: 'CS2024002' },
  { id: 3, name: 'Carol Williams', rollNo: 'CS2024003' },
  { id: 4, name: 'David Brown', rollNo: 'CS2024004' },
  { id: 5, name: 'Emma Davis', rollNo: 'CS2024005' },
  { id: 6, name: 'Frank Miller', rollNo: 'CS2024006' },
  { id: 7, name: 'Grace Wilson', rollNo: 'CS2024007' },
  { id: 8, name: 'Henry Moore', rollNo: 'CS2024008' },
];

export default function Attendance() {
  const [selectedCourse, setSelectedCourse] = useState(courses[0]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [attendance, setAttendance] = useState<Record<number, 'present' | 'absent'>>({});

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const toggleAttendance = (studentId: number, status: 'present' | 'absent') => {
    setAttendance({ ...attendance, [studentId]: status });
  };

  const saveAttendance = () => {
    alert('Attendance saved successfully!');
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl mb-1">Attendance</h1>
        <p className="text-slate-600">Mark and track student attendance</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="col-span-1 bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <div className="flex gap-2">
              <button onClick={previousMonth} className="p-2 hover:bg-slate-100 rounded-lg transition">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={nextMonth} className="p-2 hover:bg-slate-100 rounded-lg transition">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-2">
            {dayNames.map((day) => (
              <div key={day} className="text-center text-xs text-slate-500 py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square"></div>
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const isToday = day === new Date().getDate() &&
                             currentDate.getMonth() === new Date().getMonth() &&
                             currentDate.getFullYear() === new Date().getFullYear();
              return (
                <button
                  key={day}
                  className={`aspect-square flex items-center justify-center rounded-lg text-sm transition ${
                    isToday
                      ? 'bg-blue-600 text-white'
                      : 'hover:bg-slate-100'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-slate-200">
            <label className="block text-sm mb-2 text-slate-700">Select Course</label>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            >
              {courses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Student List */}
        <div className="col-span-2 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <h3 className="text-lg mb-1">{selectedCourse}</h3>
            <p className="text-sm text-slate-600">Mark attendance for today</p>
          </div>

          <div className="p-6">
            <div className="space-y-3">
              {students.map((student) => (
                <div key={student.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition">
                  <div>
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-slate-500">{student.rollNo}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleAttendance(student.id, 'present')}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                        attendance[student.id] === 'present'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-600'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                      Present
                    </button>
                    <button
                      onClick={() => toggleAttendance(student.id, 'absent')}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                        attendance[student.id] === 'absent'
                          ? 'bg-red-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600'
                      }`}
                    >
                      <X className="w-4 h-4" />
                      Absent
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={saveAttendance}
              className="w-full mt-6 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
            >
              Save Attendance
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
