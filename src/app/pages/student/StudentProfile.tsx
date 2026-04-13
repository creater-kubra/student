import { Mail, Phone, MapPin, Calendar, Book, Award } from 'lucide-react';

export default function StudentProfile() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl mb-1">Profile</h1>
        <p className="text-slate-600">View and manage your profile information</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="col-span-1">
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-3xl mx-auto mb-4">
                AJ
              </div>
              <h2 className="text-xl mb-1">Alice Johnson</h2>
              <p className="text-slate-500">CS2024001</p>
            </div>

            <div className="space-y-3 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600">alice.j@university.edu</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600">New York, USA</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600">Joined Sep 2024</span>
              </div>
            </div>

            <button className="w-full mt-6 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition">
              Edit Profile
            </button>
          </div>
        </div>

        {/* Details */}
        <div className="col-span-2 space-y-6">
          {/* Academic Information */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <Book className="w-5 h-5" />
              </div>
              <h3 className="text-lg">Academic Information</h3>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-slate-600 mb-1">Major</p>
                <p className="font-medium">Computer Science</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Department</p>
                <p className="font-medium">Engineering</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Year</p>
                <p className="font-medium">Sophomore</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Semester</p>
                <p className="font-medium">Spring 2026</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Student ID</p>
                <p className="font-medium">CS2024001</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Admission Date</p>
                <p className="font-medium">September 1, 2024</p>
              </div>
            </div>
          </div>

          {/* Performance Summary */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-violet-50 text-violet-600 rounded-xl flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-lg">Performance Summary</h3>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-slate-600 mb-1">Current GPA</p>
                <p className="text-3xl text-blue-600 mb-1">3.85</p>
                <p className="text-sm text-emerald-600">+0.15 from last semester</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Cumulative GPA</p>
                <p className="text-3xl text-blue-600 mb-1">3.75</p>
                <p className="text-sm text-slate-600">Overall performance</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Credits Earned</p>
                <p className="text-2xl mb-1">42</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Credits Required</p>
                <p className="text-2xl mb-1">120</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-600">Degree Progress</span>
                <span className="text-sm font-medium">35%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '35%' }}></div>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h3 className="text-lg mb-6">Emergency Contact</h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-slate-600 mb-1">Contact Name</p>
                <p className="font-medium">Mary Johnson</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Relationship</p>
                <p className="font-medium">Mother</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Phone Number</p>
                <p className="font-medium">+1 (555) 987-6543</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Email</p>
                <p className="font-medium">mary.j@email.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
