import { useState } from 'react';
import { Plus, Edit2, Trash2, Users, X } from 'lucide-react';

interface Course {
  id: number;
  name: string;
  code: string;
  instructor: string;
  enrolled: number;
  duration: string;
  schedule: string;
}

const mockCourses: Course[] = [
  { id: 1, name: 'Data Structures & Algorithms', code: 'CS301', instructor: 'Dr. Sarah Mitchell', enrolled: 487, duration: '12 weeks', schedule: 'Mon, Wed 10:00 AM' },
  { id: 2, name: 'Financial Accounting', code: 'BA201', instructor: 'Prof. James Wilson', enrolled: 423, duration: '10 weeks', schedule: 'Tue, Thu 2:00 PM' },
  { id: 3, name: 'Mechanical Engineering', code: 'EN405', instructor: 'Dr. Robert Chen', enrolled: 356, duration: '14 weeks', schedule: 'Mon, Wed, Fri 9:00 AM' },
  { id: 4, name: 'Modern Art History', code: 'AR102', instructor: 'Dr. Emily Davis', enrolled: 289, duration: '8 weeks', schedule: 'Tue, Thu 11:00 AM' },
  { id: 5, name: 'Human Anatomy', code: 'MD101', instructor: 'Dr. Michael Brown', enrolled: 312, duration: '16 weeks', schedule: 'Mon, Wed, Fri 1:00 PM' },
  { id: 6, name: 'Database Systems', code: 'CS402', instructor: 'Prof. Lisa Anderson', enrolled: 398, duration: '12 weeks', schedule: 'Tue, Thu 3:00 PM' },
];

export default function Courses() {
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    instructor: '',
    enrolled: 0,
    duration: '',
    schedule: '',
  });

  const handleAddCourse = () => {
    setEditingCourse(null);
    setFormData({ name: '', code: '', instructor: '', enrolled: 0, duration: '', schedule: '' });
    setShowModal(true);
  };

  const handleEditCourse = (course: Course) => {
    setEditingCourse(course);
    setFormData({
      name: course.name,
      code: course.code,
      instructor: course.instructor,
      enrolled: course.enrolled,
      duration: course.duration,
      schedule: course.schedule,
    });
    setShowModal(true);
  };

  const handleDeleteCourse = (id: number) => {
    setCourses(courses.filter((c) => c.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCourse) {
      setCourses(
        courses.map((c) =>
          c.id === editingCourse.id ? { ...c, ...formData } : c
        )
      );
    } else {
      const newCourse: Course = {
        id: Math.max(...courses.map((c) => c.id)) + 1,
        ...formData,
      };
      setCourses([...courses, newCourse]);
    }
    setShowModal(false);
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl mb-1">Courses</h1>
          <p className="text-slate-600">Manage course catalog and schedules</p>
        </div>
        <button
          onClick={handleAddCourse}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
        >
          <Plus className="w-5 h-5" />
          Add Course
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg mb-1">{course.name}</h3>
                <p className="text-sm text-slate-500">{course.code}</p>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => handleEditCourse(course)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteCourse(course.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Instructor</span>
                <span>{course.instructor}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Duration</span>
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Schedule</span>
                <span>{course.schedule}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600">{course.enrolled} students enrolled</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h2 className="text-xl">{editingCourse ? 'Edit Course' : 'Add Course'}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-lg transition">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm mb-2 text-slate-700">Course Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-slate-700">Course Code</label>
                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-slate-700">Instructor</label>
                <input
                  type="text"
                  value={formData.instructor}
                  onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-slate-700">Enrolled Students</label>
                <input
                  type="number"
                  value={formData.enrolled}
                  onChange={(e) => setFormData({ ...formData, enrolled: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-slate-700">Duration</label>
                <input
                  type="text"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="e.g., 12 weeks"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-slate-700">Schedule</label>
                <input
                  type="text"
                  value={formData.schedule}
                  onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="e.g., Mon, Wed 10:00 AM"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
                >
                  {editingCourse ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
