import { Clock, MapPin, User } from 'lucide-react';

const enrolledCourses = [
  {
    id: 1,
    name: 'Data Structures & Algorithms',
    code: 'CS301',
    instructor: 'Dr. Sarah Mitchell',
    schedule: 'Mon, Wed 10:00 AM',
    room: 'Room 301',
    credits: 4,
    progress: 75,
  },
  {
    id: 2,
    name: 'Database Systems',
    code: 'CS402',
    instructor: 'Prof. Lisa Anderson',
    schedule: 'Tue, Thu 2:00 PM',
    room: 'Room 205',
    credits: 3,
    progress: 68,
  },
  {
    id: 3,
    name: 'Web Development',
    code: 'CS305',
    instructor: 'Dr. Michael Chen',
    schedule: 'Wed, Fri 11:00 AM',
    room: 'Room 410',
    credits: 3,
    progress: 82,
  },
  {
    id: 4,
    name: 'Software Engineering',
    code: 'CS401',
    instructor: 'Prof. Robert Kim',
    schedule: 'Mon, Wed, Fri 2:00 PM',
    room: 'Room 302',
    credits: 4,
    progress: 60,
  },
  {
    id: 5,
    name: 'Computer Networks',
    code: 'CS403',
    instructor: 'Dr. Emily Davis',
    schedule: 'Tue, Thu 9:00 AM',
    room: 'Room 215',
    credits: 3,
    progress: 71,
  },
];

export default function StudentCourses() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl mb-1">My Courses</h1>
        <p className="text-slate-600">Your enrolled courses for this semester</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {enrolledCourses.map((course) => (
          <div key={course.id} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg mb-1">{course.name}</h3>
                <p className="text-sm text-slate-500">{course.code}</p>
              </div>
              <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-sm">
                {course.credits} Credits
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <User className="w-4 h-4" />
                <span>{course.instructor}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Clock className="w-4 h-4" />
                <span>{course.schedule}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4" />
                <span>{course.room}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-600">Course Progress</span>
                <span className="text-sm font-medium">{course.progress}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
