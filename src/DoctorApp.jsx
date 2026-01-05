import React, { useState, useRef } from 'react';
import { Eye, EyeOff, Mail, Lock, ArrowLeft, CheckCircle, X, User, Calendar, Clock, Settings, FileText, BarChart3, MapPin, Search, Volume2, PhoneOff, Video, Plus } from 'lucide-react';

const DoctorApp = () => {
  const [currentScreen, setCurrentScreen] = useState('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const otpRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  const handleOtpChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < 3) otpRefs[index + 1].current?.focus();
    }
  };

  const appointments = [
    { name: 'Emily James', time: '09:32 AM', type: 'General Checkup' },
    { name: 'Emily James', time: '11:32 AM', type: 'Follow-up' },
    { name: 'Emily James', time: '11:32 AM', type: 'Consultation' }
  ];

  const patients = [
    { id: 1, name: 'Emily James', date: 'Aug 28, 2025', time: '10:35 AM', image: 'https://i.pravatar.cc/150?img=1' },
    { id: 2, name: 'Lily Jones', date: 'Aug 29, 2025', time: '11:30 AM', image: 'https://i.pravatar.cc/150?img=5' },
    { id: 3, name: 'Freddy L', date: 'Aug 28, 2025', time: '10:35 AM', image: 'https://i.pravatar.cc/150?img=12' }
  ];

  const days = [
    { day: 'Mon', date: '11' },
    { day: 'Tue', date: '12' },
    { day: 'Wed', date: '13' },
    { day: 'Thu', date: '14' },
    { day: 'Fri', date: '15' },
    { day: 'Sat', date: '16' },
    { day: 'Sun', date: '17' }
  ];

  const NavigationBar = () => (
    <div className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 p-4">
      <div className="max-w-7xl mx-auto flex flex-wrap gap-2">
        <button onClick={() => setCurrentScreen('signin')} className={`px-4 py-2 rounded-lg font-medium text-sm ${currentScreen === 'signin' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Sign In</button>
        <button onClick={() => setCurrentScreen('signup')} className={`px-4 py-2 rounded-lg font-medium text-sm ${currentScreen === 'signup' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Sign Up</button>
        <button onClick={() => setCurrentScreen('forgot')} className={`px-4 py-2 rounded-lg font-medium text-sm ${currentScreen === 'forgot' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Forgot Password</button>
        <button onClick={() => setCurrentScreen('otp')} className={`px-4 py-2 rounded-lg font-medium text-sm ${currentScreen === 'otp' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>OTP</button>
        <button onClick={() => setCurrentScreen('setpassword')} className={`px-4 py-2 rounded-lg font-medium text-sm ${currentScreen === 'setpassword' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Set Password</button>
        <button onClick={() => setCurrentScreen('profile')} className={`px-4 py-2 rounded-lg font-medium text-sm ${currentScreen === 'profile' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Profile</button>
        <button onClick={() => setCurrentScreen('home')} className={`px-4 py-2 rounded-lg font-medium text-sm ${currentScreen === 'home' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Dashboard</button>
        <button onClick={() => setCurrentScreen('reschedule')} className={`px-4 py-2 rounded-lg font-medium text-sm ${currentScreen === 'reschedule' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Reschedule</button>
        <button onClick={() => setCurrentScreen('patients')} className={`px-4 py-2 rounded-lg font-medium text-sm ${currentScreen === 'patients' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Patients</button>
        <button onClick={() => setCurrentScreen('reject')} className={`px-4 py-2 rounded-lg font-medium text-sm ${currentScreen === 'reject' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Reject</button>
        <button onClick={() => setCurrentScreen('complete')} className={`px-4 py-2 rounded-lg font-medium text-sm ${currentScreen === 'complete' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Complete</button>
        <button onClick={() => setCurrentScreen('videocall')} className={`px-4 py-2 rounded-lg font-medium text-sm ${currentScreen === 'videocall' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Video Call</button>
        <button onClick={() => setCurrentScreen('prescription')} className={`px-4 py-2 rounded-lg font-medium text-sm ${currentScreen === 'prescription' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Prescription</button>
      </div>
    </div>
  );

  const SignInScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4 pt-24">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 bg-gradient-to-br from-purple-100 to-blue-100 p-8 flex flex-col items-center justify-center">
          <div className="text-6xl mb-4">👨‍⚕️</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Hello! Welcome to XpertMed. 👋</h2>
          <p className="text-gray-600 text-center">Doctor Appointment Scheduling Made Easy</p>
        </div>
        <div className="w-full md:w-1/2 p-8">
          <div className="inline-block px-4 py-1 bg-black text-white text-sm rounded-md mb-4">Logo</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Let's Sign In.</h1>
          <p className="text-gray-600 mb-6">Experience AI Health Assistant</p>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input type="email" placeholder="doc@gmail.com" className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input type={showPassword ? "text" : "password"} placeholder="Password" className="w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
                <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <button onClick={() => setCurrentScreen('home')} className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700">Sign In →</button>
            <p className="text-center text-sm">Don't have an account? <button onClick={() => setCurrentScreen('signup')} className="text-purple-600 font-semibold">Sign Up</button></p>
          </div>
        </div>
      </div>
    </div>
  );

  const SignUpScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4 pt-24">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 bg-gradient-to-br from-purple-100 to-blue-100 p-8 flex flex-col items-center justify-center">
          <div className="text-6xl mb-4">👩‍⚕️</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Doctor Appointments, Simplified</h2>
          <p className="text-gray-600 text-center">Easy booking and management</p>
        </div>
        <div className="w-full md:w-1/2 p-8">
          <div className="inline-block px-4 py-1 bg-black text-white text-sm rounded-md mb-4">Logo</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Sign Up For Free.</h1>
          <p className="text-gray-600 mb-6">Get started in minutes</p>
          <div className="space-y-4">
            <input type="email" placeholder="doc@gmail.com" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
            <input type="password" placeholder="Password" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
            <input type="password" placeholder="Confirm Password" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
            <button onClick={() => setCurrentScreen('profile')} className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700">Sign Up →</button>
          </div>
        </div>
      </div>
    </div>
  );

  const ForgotPasswordScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4 pt-24">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 bg-gradient-to-br from-purple-100 to-blue-100 p-8 flex items-center justify-center">
          <div className="text-6xl">👩‍⚕️</div>
        </div>
        <div className="w-full md:w-1/2 p-8">
          <div className="inline-block px-4 py-1 bg-black text-white text-sm rounded-md mb-4">Logo</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Forgot Password</h1>
          <p className="text-gray-600 mb-6">Enter your email</p>
          <div className="space-y-4">
            <input type="email" placeholder="Enter your email" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
            <button onClick={() => setCurrentScreen('otp')} className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700">Continue →</button>
            <button onClick={() => setCurrentScreen('signin')} className="w-full text-gray-600 py-2 flex items-center justify-center gap-2"><ArrowLeft className="w-4 h-4" /> Back</button>
          </div>
        </div>
      </div>
    </div>
  );

  const OTPScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4 pt-24">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 bg-gradient-to-br from-purple-100 to-blue-100 p-8 flex items-center justify-center">
          <div className="text-6xl">🔑</div>
        </div>
        <div className="w-full md:w-1/2 p-8">
          <div className="inline-block px-4 py-1 bg-black text-white text-sm rounded-md mb-4">Logo</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">OTP Confirmation 🔑</h1>
          <p className="text-gray-600 mb-6">Enter 4 digit code</p>
          <div className="space-y-6">
            <div className="flex justify-center gap-3">
              {otp.map((digit, idx) => (
                <input key={idx} ref={otpRefs[idx]} type="text" maxLength="1" value={digit} onChange={(e) => handleOtpChange(idx, e.target.value)}
                  className="w-14 h-14 text-center text-2xl font-bold border-2 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" placeholder="0" />
              ))}
            </div>
            <button onClick={() => setCurrentScreen('setpassword')} className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700">Continue →</button>
          </div>
        </div>
      </div>
    </div>
  );

  const SetPasswordScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4 pt-24">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 bg-gradient-to-br from-purple-100 to-blue-100 p-8 flex items-center justify-center">
          <div className="text-6xl">🔐</div>
        </div>
        <div className="w-full md:w-1/2 p-8">
          <div className="inline-block px-4 py-1 bg-black text-white text-sm rounded-md mb-4">Logo</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Set Your Password 🔐</h1>
          <div className="space-y-6">
            <div>
              <input type="password" value="••••••••••••" readOnly className="w-full px-4 py-3 border-2 border-green-300 bg-green-50 rounded-lg" />
              <p className="text-xs text-green-600 mt-2 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Password confirmed 👍</p>
            </div>
            <button onClick={() => setCurrentScreen('profile')} className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700">Continue →</button>
          </div>
        </div>
      </div>
    </div>
  );

  const ProfileScreen = () => (
    <div className="min-h-screen bg-gray-50 p-4 pt-24">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-3">
            <User className="w-8 h-8 text-purple-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">Profile Management</h2>
          <p className="text-sm text-gray-500">Dr. Meganam Stack</p>
        </div>
        <div className="space-y-4">
          <input type="text" placeholder="Search Your Category" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
          <input type="text" placeholder="Years of experience" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
          <select className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none">
            <option>Japan</option>
            <option>USA</option>
            <option>UK</option>
          </select>
          <button onClick={() => setCurrentScreen('home')} className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700">Continue</button>
        </div>
      </div>
    </div>
  );

  const HomeScreen = () => (
    <div className="min-h-screen bg-gray-50 p-4 pt-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center text-white font-bold">A</div>
            <div>
              <h1 className="text-2xl font-bold">Hello, John!</h1>
              <p className="text-sm text-gray-500">📍 New York</p>
            </div>
          </div>
          <Settings className="w-6 h-6 text-gray-600" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold mb-4">Today appointment</h2>
            <div className="grid grid-cols-7 gap-2 mb-6">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                <div key={day} className="text-center">
                  <p className="text-xs text-gray-500 mb-2">{day}</p>
                  <button className={`w-full py-2 rounded-lg ${idx === 3 ? 'bg-purple-600 text-white' : 'text-gray-700'}`}>{11 + idx}</button>
                </div>
              ))}
            </div>
            <div className="flex gap-2 flex-wrap">
              <button onClick={() => setCurrentScreen('reschedule')} className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm">
                <Calendar className="w-4 h-4" /> Reschedule
              </button>
              <button onClick={() => setCurrentScreen('patients')} className="flex items-center gap-2 px-4 py-2 border rounded-lg text-sm">
                <FileText className="w-4 h-4" /> Patients
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border rounded-lg text-sm">
                <BarChart3 className="w-4 h-4" /> Report
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold mb-4">Upcoming (5)</h2>
            <div className="bg-purple-50 rounded-xl p-4 mb-4">
              <p className="text-sm text-purple-800">Consults today</p>
              <span className="text-3xl font-bold text-purple-600">5</span> of 8
            </div>
            <div className="space-y-3">
              {appointments.map((apt, idx) => (
                <div key={idx} className="flex justify-between items-center py-2 border-b">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                    <div>
                      <p className="font-medium text-sm">{apt.name}</p>
                      <p className="text-xs text-gray-500">{apt.time}</p>
                    </div>
                  </div>
                  <button onClick={() => setCurrentScreen('videocall')} className="text-purple-600 text-xs font-medium">Call</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const RescheduleScreen = () => (
    <div className="min-h-screen bg-gray-50 p-4 pt-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Reschedule Appointments</h1>
          <button onClick={() => setCurrentScreen('home')} className="text-purple-600">← Back</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white border rounded-xl overflow-hidden">
              <div className="h-32 bg-gray-200"></div>
              <div className="p-4">
                <p className="text-sm text-gray-600 mb-1">🕐 10:32 AM · Aug 29</p>
                <p className="font-semibold">Patient Name</p>
                <p className="text-xs text-gray-500 mb-3">Teeth Cleanness</p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-purple-100 text-purple-600 py-2 rounded-lg text-sm">Reschedule</button>
                  <button className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg text-sm">Reject</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const AppointmentCard = ({ type }) => (
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-sm mx-auto">
      <div className="p-6 bg-white border-b border-gray-100">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-700 rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <div>
              <h2 className="text-gray-900 font-semibold text-lg">Hello, John!</h2>
              <div className="flex items-center gap-1 text-gray-500 text-sm mt-0.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>New York, United State</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-xl transition">
              <Search className="w-5 h-5 text-gray-600" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-300 to-orange-400 overflow-hidden">
              <img src="https://i.pravatar.cc/150?img=33" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar className="w-4 h-4" />
          <span className="text-sm font-medium">JUN 23, 2025</span>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 font-semibold text-base mb-4">Today appointment</h3>
          
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-indigo-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">{appointments.length}</span>
              </div>
              <span className="text-gray-600 text-sm">Consults for today</span>
            </div>
            <div className="relative w-16 h-16">
              <svg className="w-16 h-16 transform -rotate-90">
                <circle cx="32" cy="32" r="28" stroke="#e5e7eb" strokeWidth="6" fill="none" />
                <circle cx="32" cy="32" r="28" stroke="#4338ca" strokeWidth="6" fill="none" strokeDasharray="176" strokeDashoffset="44" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          <div className="space-y-3 mb-5">
            {appointments.map((apt, i) => (
              <div key={i} className="flex items-center justify-between py-2.5 border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                    <img src={`https://i.pravatar.cc/150?img=${10 + i}`} alt={apt.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-gray-900 font-medium text-sm">{apt.name}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{apt.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-gray-600 text-xs font-medium">{apt.time}</span>
                  </div>
                  <button onClick={() => setCurrentScreen('videocall')} className="text-blue-600 text-xs font-semibold hover:underline">Call Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-6">
          {days.map((d, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-gray-500 text-xs mb-1.5">{d.day}</span>
              <div className={`w-full py-2 rounded-xl text-center text-sm font-semibold transition ${
                i === 2 ? 'bg-indigo-700 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-150'
              }`}>
                {d.date}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-3 mb-6">
          <div className="rounded-2xl p-3.5 text-center bg-blue-50">
            <div className="text-blue-700 font-bold text-sm mb-1">10 (3)</div>
            <div className="text-blue-600 text-xs font-medium">Reschedule</div>
          </div>
          <div className={`rounded-2xl p-3.5 text-center ${
            type === 'patients' ? 'bg-indigo-700' : type === 'reject' ? 'bg-purple-100' : 'bg-purple-100'
          }`}>
            <div className={`font-bold text-sm mb-1 ${
              type === 'patients' ? 'text-white' : 'text-purple-700'
            }`}>10 (3)</div>
            <div className={`text-xs font-medium ${
              type === 'patients' ? 'text-white' : 'text-purple-600'
            }`}>Patient List</div>
          </div>
          <div className={`rounded-2xl p-3.5 text-center ${
            type === 'reject' ? 'bg-indigo-700' : 'bg-purple-100'
          }`}>
            <div className={`font-bold text-sm mb-1 ${
              type === 'reject' ? 'text-white' : 'text-purple-700'
            }`}>1,567</div>
            <div className={`text-xs font-medium ${
              type === 'reject' ? 'text-white' : 'text-purple-600'
            }`}>Reject</div>
          </div>
          <div className={`rounded-2xl p-3.5 text-center ${
            type === 'complete' ? 'bg-indigo-700' : 'bg-purple-100'
          }`}>
            <div className={`font-bold text-sm mb-1 ${
              type === 'complete' ? 'text-white' : 'text-purple-700'
            }`}>1,567</div>
            <div className={`text-xs font-medium ${
              type === 'complete' ? 'text-white' : 'text-purple-600'
            }`}>Complete</div>
          </div>
        </div>

        {type === 'reject' && (
          <button className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-semibold py-3.5 rounded-2xl transition shadow-lg shadow-indigo-200 mb-6">
            Reject
          </button>
        )}
        {type === 'complete' && (
          <button className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-semibold py-3.5 rounded-2xl transition shadow-lg shadow-indigo-200 mb-6">
            Complete
          </button>
        )}

        <div>
          <h3 className="text-gray-900 font-semibold text-base mb-3">Patients List</h3>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {patients.map((patient) => (
              <div key={patient.id} className="flex-shrink-0 w-40">
                <div className="bg-gray-50 rounded-2xl p-3 mb-2.5 hover:bg-gray-100 transition cursor-pointer">
                  <div className="w-full h-32 bg-gray-200 rounded-xl mb-3 overflow-hidden">
                    <img src={patient.image} alt={patient.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-600 text-xs mb-2">
                    <Clock className="w-3 h-3" />
                    <span>{patient.time} · {patient.date}</span>
                  </div>
                  <p className="text-gray-900 font-medium text-sm mb-0.5">{patient.name}</p>
                  <p className="text-gray-500 text-xs">Lily Jones</p>
                </div>
                <button className={`w-full py-2 rounded-xl text-xs font-semibold transition ${
                  type === 'reject' ? 'bg-red-100 text-red-600 hover:bg-red-200' :
                  type === 'complete' ? 'bg-indigo-700 text-white hover:bg-indigo-800' :
                  'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}>
                  {type === 'reject' ? 'Reject' : type === 'complete' ? 'Complete' : 'Reschedule'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const VideoCallScreen = () => (
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-md h-[700px] relative mx-auto">
      <div className="relative w-full h-full bg-gray-900">
        <img 
          src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&h=1200&fit=crop" 
          alt="Patient"
          className="w-full h-full object-cover"
        />
        
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/50 to-transparent" />
        
        <button className="absolute top-6 right-6 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition">
          <X className="w-5 h-5 text-white" />
        </button>

        <div className="absolute bottom-32 right-6 w-32 h-44 bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20">
          <img 
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=400&fit=crop" 
            alt="Doctor"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
            <p className="text-white text-xs font-semibold">Dr. Spike Brown</p>
            <p className="text-white/70 text-[10px]">Certified Psychiatrist</p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent pt-20 pb-8 px-6">
          <div className="flex items-center justify-center gap-4">
            <button onClick={() => setCurrentScreen('prescription')} className="bg-indigo-700 hover:bg-indigo-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition shadow-lg flex items-center gap-2">
              Medical Records
            </button>

            <button className="w-12 h-12 bg-white rounded-xl flex items-center justify-center hover:bg-gray-100 transition shadow-lg">
              <Volume2 className="w-5 h-5 text-gray-700" />
            </button>

            <button className="w-12 h-12 bg-red-500 hover:bg-red-600 rounded-xl flex items-center justify-center transition shadow-lg">
              <PhoneOff className="w-5 h-5 text-white" />
            </button>

            <button className="w-12 h-12 bg-white rounded-xl flex items-center justify-center hover:bg-gray-100 transition shadow-lg">
              <Video className="w-5 h-5 text-gray-700" />
            </button>

            <button onClick={() => setCurrentScreen('prescription')} className="bg-indigo-700 hover:bg-indigo-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition shadow-lg flex items-center gap-2">
              Add Medicine
            </button>
          </div>
        </div>

        <div className="absolute top-6 left-6 flex items-center gap-2 bg-red-500/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          <span className="text-white text-xs font-semibold">REC</span>
        </div>
      </div>
    </div>
  );

  const MedicalPrescriptionScreen = () => (
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-md mx-auto">
      <div className="p-6 bg-white border-b border-gray-100">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-700 rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <div>
              <h2 className="text-gray-900 font-semibold text-lg">Medical Prescription</h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-xl transition">
              <Search className="w-5 h-5 text-gray-600" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-300 to-orange-400 overflow-hidden">
              <img src="https://i.pravatar.cc/150?img=33" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900 font-semibold text-base">Create Prescription for</h3>
          </div>
          
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
              <img src="https://i.pravatar.cc/150?img=1" alt="Emily James" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-gray-900 font-semibold text-sm">Emily James</p>
              <p className="text-gray-500 text-xs">Patient ID: #12345</p>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="text-gray-900 font-semibold text-sm mb-3">Prescribed Medication</h4>
          
          <div className="bg-gray-50 rounded-2xl p-4 mb-3">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gray-300 rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-gray-400 rounded" />
                </div>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">Oxycodone 5X</p>
                  <p className="text-gray-500 text-xs">Antibiotic</p>
                </div>
              </div>
              <button className="text-indigo-600 text-xs font-semibold hover:underline">
                Change
              </button>
            </div>
            <div className="text-xs text-gray-600">
              <p>Take 2 pills daily after meal</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-4 mb-3">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gray-300 rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-gray-400 rounded" />
                </div>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">Amoxicillin 20mg</p>
                  <p className="text-gray-500 text-xs">Antibiotic</p>
                </div>
              </div>
              <button className="text-indigo-600 text-xs font-semibold hover:underline">
                Change
              </button>
            </div>
            <div className="text-xs text-gray-600">
              <p>Take 1 pill daily before sleep</p>
            </div>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden mb-4">
            <table className="w-full text-xs">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 font-semibold text-gray-700">Medicine</th>
                  <th className="text-center p-3 font-semibold text-gray-700">Dosage</th>
                  <th className="text-center p-3 font-semibold text-gray-700">Duration</th>
                  <th className="text-center p-3 font-semibold text-gray-700 w-10"></th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-100">
                  <td className="p-3 text-gray-900">Oxycodone</td>
                  <td className="p-3 text-center text-gray-600">2 pills</td>
                  <td className="p-3 text-center text-gray-600">5 days</td>
                  <td className="p-3 text-center">
                    <button className="w-6 h-6 bg-indigo-700 rounded-lg flex items-center justify-center hover:bg-indigo-800 transition">
                      <Plus className="w-3 h-3 text-white" />
                    </button>
                  </td>
                </tr>
                <tr className="border-t border-gray-100">
                  <td className="p-3 text-gray-900">Amoxicillin</td>
                  <td className="p-3 text-center text-gray-600">1 pill</td>
                  <td className="p-3 text-center text-gray-600">7 days</td>
                  <td className="p-3 text-center">
                    <button className="w-6 h-6 bg-indigo-700 rounded-lg flex items-center justify-center hover:bg-indigo-800 transition">
                      <Plus className="w-3 h-3 text-white" />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <button className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-semibold py-3.5 rounded-2xl transition shadow-lg shadow-indigo-200 mb-4 flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" />
          Add Medicine
        </button>

        <button onClick={() => setCurrentScreen('home')} className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3.5 rounded-2xl transition">
          Back
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationBar />
      {currentScreen === 'signin' && <SignInScreen />}
      {currentScreen === 'signup' && <SignUpScreen />}
      {currentScreen === 'forgot' && <ForgotPasswordScreen />}
      {currentScreen === 'otp' && <OTPScreen />}
      {currentScreen === 'setpassword' && <SetPasswordScreen />}
      {currentScreen === 'profile' && <ProfileScreen />}
      {currentScreen === 'home' && <HomeScreen />}
      {currentScreen === 'reschedule' && <RescheduleScreen />}
      {currentScreen === 'patients' && <div className="min-h-screen bg-gray-50 p-4 pt-24"><AppointmentCard type="patients" /></div>}
      {currentScreen === 'reject' && <div className="min-h-screen bg-gray-50 p-4 pt-24"><AppointmentCard type="reject" /></div>}
      {currentScreen === 'complete' && <div className="min-h-screen bg-gray-50 p-4 pt-24"><AppointmentCard type="complete" /></div>}
      {currentScreen === 'videocall' && <div className="min-h-screen bg-gray-50 p-4 pt-24"><VideoCallScreen /></div>}
      {currentScreen === 'prescription' && <div className="min-h-screen bg-gray-50 p-4 pt-24"><MedicalPrescriptionScreen /></div>}
    </div>
  );
};

export default DoctorApp;