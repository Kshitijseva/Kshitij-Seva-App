
import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  Users,
  MapPin,
  CalendarOff,
  Briefcase,
  UserPlus,
  Navigation,
  FileText,
  Wallet,
  HeartPulse,
  GraduationCap,
  Sprout,
  Coins,
  ShieldAlert,
  Baby,
  PawPrint,
  LogOut,
  Globe,
  Menu,
  X,
  Plus,
  CheckCircle2,
  Camera
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const TRANSLATIONS = {
  en: {
    appName: 'Kshitij Seva Foundation',
    tagline: 'NGO Management System',
    login: 'Sign In',
    logout: 'Sign Out',
    email: 'Email Address',
    password: 'Password',
    role: 'Select Role',
    superAdmin: 'Super Admin',
    projectManager: 'Project Manager',
    staff: 'Staff',
    dashboard: 'Dashboard',
    staffMgmt: 'Staff Management',
    attendance: 'Attendance (GPS + Selfie)',
    leave: 'Leave Management',
    projects: 'Projects',
    beneficiaries: 'Beneficiaries',
    fieldVisits: 'Field Visits',
    reports: 'Activity Reports',
    finance: 'Finance & Budget',
    health: 'Health',
    education: 'Education',
    agriculture: 'Agriculture',
    livelihood: 'Livelihood',
    women: 'Women Empowerment',
    child: 'Child Protection',
    livestock: 'Livestock',
    totalStaff: 'Active Staff',
    totalBeneficiaries: 'Beneficiaries',
    activeProjects: 'Active Projects',
    budgetUtilized: 'Budget Utilized',
    markAttendance: 'Mark GPS + Selfie Attendance',
    captureLocation: 'Capture GPS Location',
    locationCaptured: 'Location Captured',
    submitAttendance: 'Submit Attendance',
    addNew: 'Add New',
    status: 'Status',
    date: 'Date',
    name: 'Name',
    sector: 'Sector',
    budget: 'Budget',
    spent: 'Spent',
    welcome: 'Welcome back',
    authorizedOnly: 'Restricted access: Authorized users only.'
  },
  hi: {
    appName: 'क्षितिज सेवा फाउंडेशन',
    tagline: 'एनजीओ प्रबंधन प्रणाली',
    login: 'साइन इन करें',
    logout: 'लॉग आउट',
    email: 'ईमेल पता',
    password: 'पासवर्ड',
    role: 'भूमिका चुनें',
    superAdmin: 'सुपर एडमिन',
    projectManager: 'प्रोजेक्ट मैनेजर',
    staff: 'स्टाफ',
    dashboard: 'डैशबोर्ड',
    staffMgmt: 'स्टाफ प्रबंधन',
    attendance: 'उपस्थिति (GPS + सेल्फी)',
    leave: 'अवकाश प्रबंधन',
    projects: 'परियोजनाएं',
    beneficiaries: 'लाभार्थी पंजीकरण',
    fieldVisits: 'क्षेत्र भ्रमण',
    reports: 'गतिविधि रिपोर्ट',
    finance: 'वित्त और बजट',
    health: 'स्वास्थ्य',
    education: 'शिक्षा',
    agriculture: 'कृषि',
    livelihood: 'आजीविका',
    women: 'महिला सशक्तिकरण',
    child: 'बाल संरक्षण',
    livestock: 'पशुपालन',
    totalStaff: 'सक्रिय स्टाफ',
    totalBeneficiaries: 'लाभार्थी',
    activeProjects: 'सक्रिय परियोजनाएं',
    budgetUtilized: 'बजट उपयोग',
    markAttendance: 'GPS और सेल्फी उपस्थिति दर्ज करें',
    captureLocation: 'GPS लोकेशन लें',
    locationCaptured: 'लोकेशन प्राप्त हुई',
    submitAttendance: 'उपस्थिति जमा करें',
    addNew: 'नया जोड़ें',
    status: 'स्थिति',
    date: 'तारीख',
    name: 'नाम',
    sector: 'क्षेत्र',
    budget: 'बजट',
    spent: 'खर्च',
    welcome: 'स्वागत है',
    authorizedOnly: 'प्रतिबंधित प्रवेश: केवल अधिकृत उपयोगकर्ताओं के लिए।'
  }
};

const SECTORS = [
  { id: 'health', icon: HeartPulse, color: '#ef4444' },
  { id: 'education', icon: GraduationCap, color: '#3b82f6' },
  { id: 'agriculture', icon: Sprout, color: '#22c55e' },
  { id: 'livelihood', icon: Coins, color: '#f59e0b' },
  { id: 'women', icon: ShieldAlert, color: '#ec4899' },
  { id: 'child', icon: Baby, color: '#8b5cf6' },
  { id: 'livestock', icon: PawPrint, color: '#14b8a6' }
];

const INITIAL_PROJECTS = [
  { id: 1, name: 'Mobile Health Unit - Raigarh', sector: 'health', budget: 1200000, spent: 840000, status: 'Active' },
  { id: 2, name: 'Rural Digital School Program', sector: 'education', budget: 800000, spent: 560000, status: 'Active' },
  { id: 3, name: 'Organic Farming & Seeds Drive', sector: 'agriculture', budget: 600000, spent: 420000, status: 'Active' },
  { id: 4, name: 'SHG Women Skill Training', sector: 'women', budget: 500000, spent: 390000, status: 'Active' },
  { id: 5, name: 'Livestock Vaccination Camp', sector: 'livestock', budget: 400000, spent: 250000, status: 'Active' }
];

const INITIAL_STAFF = [
  { id: 1, name: 'Jay Pratap Singh', role: 'Super Admin', email: 'admin@kshitijseva.org', status: 'Active' },
  { id: 2, name: 'Subhankar Biswas', role: 'Project Manager', email: 'pm@kshitijseva.org', status: 'Active' },
  { id: 3, name: 'Akanksha Sharma', role: 'Staff', email: 'staff@kshitijseva.org', status: 'Active' }
];

const INITIAL_BENEFICIARIES = [
  { id: 1, name: 'Ramesh Kumar', village: 'Pata, CG', sector: 'health', date: '2026-12-20' },
  { id: 2, name: 'Sunita Devi', village: 'Raigarh, CG', sector: 'women', date: '2026-12-22' },
  { id: 3, name: 'Mohan Yadav', village: 'Champa, CG', sector: 'agriculture', date: '2026-12-25' }
];

export default function App() {
  const [lang, setLang] = useState('hi');
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Login Form
  const [email, setEmail] = useState('admin@kshitijseva.org');
  const [password, setPassword] = useState('123456');
  const [selectedRole, setSelectedRole] = useState('Super Admin');

  // Data States
  const [projects] = useState(INITIAL_PROJECTS);
  const [staff] = useState(INITIAL_STAFF);
  const [beneficiaries, setBeneficiaries] = useState(INITIAL_BENEFICIARIES);
  const [newBenName, setNewBenName] = useState('');
  const [newBenVillage, setNewBenVillage] = useState('');
  const [newBenSector, setNewBenSector] = useState('health');

  // Attendance GPS + Selfie
  const [gps, setGps] = useState(null);
  const [selfiePreview, setSelfiePreview] = useState(null);
  const [attendanceLogs, setAttendanceLogs] = useState([]);
  const [gpsStatus, setGpsStatus] = useState('');

  const t = TRANSLATIONS[lang];

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) return;
    setUser({ email, role: selectedRole, name: email.split('@')[0] });
  };

  const handleCaptureGPS = () => {
    if (!navigator.geolocation) {
      setGpsStatus('GPS not supported on this device');
      return;
    }
    setGpsStatus('Fetching GPS...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGps({
          lat: pos.coords.latitude.toFixed(5),
          lng: pos.coords.longitude.toFixed(5)
        });
        setGpsStatus(t.locationCaptured);
      },
      () => {
        setGps({ lat: '21.89740', lng: '83.39500' });
        setGpsStatus('Demo GPS Captured');
      }
    );
  };

  const handleSelfieChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelfiePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmitAttendance = () => {
    if (!gps) return alert(t.captureLocation);
    const log = {
      id: Date.now(),
      user: user?.email,
      role: user?.role,
      time: new Date().toLocaleString(),
      gps: `${gps.lat}, ${gps.lng}`,
      hasSelfie: Boolean(selfiePreview)
    };
    setAttendanceLogs([log, ...attendanceLogs]);
    setGps(null);
    setSelfiePreview(null);
    setGpsStatus('');
  };

  const handleAddBeneficiary = (e) => {
    e.preventDefault();
    if (!newBenName || !newBenVillage) return;
    setBeneficiaries([
      {
        id: Date.now(),
        name: newBenName,
        village: newBenVillage,
        sector: newBenSector,
        date: new Date().toISOString().split('T')[0]
      },
      ...beneficiaries
    ]);
    setNewBenName('');
    setNewBenVillage('');
  };

  const chartData = useMemo(
    () =>
      projects.map((p) => ({
        name: t[p.sector] || p.sector,
        budget: Math.round(p.budget / 1000),
        spent: Math.round(p.spent / 1000)
      })),
    [projects, t]
  );

  const pieData = useMemo(
    () =>
      SECTORS.map((s, i) => ({
        name: t[s.id],
        value: 15 + i * 5,
        color: s.color
      })),
    [t]
  );

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 sm:p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-orange-600">{t.appName}</h1>
              <p className="text-sm text-slate-500">{t.tagline}</p>
            </div>
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200"
            >
              <Globe className="w-4 h-4" />
              {lang === 'en' ? 'हिंदी' : 'EN'}
            </button>
          </div>

          <div className="mb-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs">
            {t.authorizedOnly}
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t.email}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t.password}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t.role}</label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="Super Admin">{t.superAdmin}</option>
                <option value="Project Manager">{t.projectManager}</option>
                <option value="Staff">{t.staff}</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2.5 rounded-lg transition"
            >
              {t.login}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'attendance', label: t.attendance, icon: MapPin },
    { id: 'beneficiaries', label: t.beneficiaries, icon: UserPlus },
    { id: 'projects', label: t.projects, icon: Briefcase },
    { id: 'staff', label: t.staffMgmt, icon: Users },
    { id: 'leave', label: t.leave, icon: CalendarOff },
    { id: 'visits', label: t.fieldVisits, icon: Navigation },
    { id: 'reports', label: t.reports, icon: FileText },
    { id: 'finance', label: t.finance, icon: Wallet }
  ];

  const totalBudget = projects.reduce((a, b) => a + b.budget, 0);
  const totalSpent = projects.reduce((a, b) => a + b.spent, 0);

  return (
    <div className="min-h-screen bg-slate-50 flex text-slate-800">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white flex flex-col transform transition-transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-orange-400 text-lg leading-tight">{t.appName}</h2>
            <p className="text-xs text-slate-400">{user.role}</p>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
                  activeTab === item.id
                    ? 'bg-orange-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          <div className="pt-4 pb-1 px-3 text-xs font-semibold text-slate-500 uppercase">
            {t.sector}
          </div>
          {SECTORS.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => {
                  setActiveTab(s.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
                  activeTab === s.id
                    ? 'bg-slate-800 text-orange-400'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" style={{ color: s.color }} />
                <span className="truncate">{t[s.id]}</span>
              </button>
            );
          })}
        </div>

        <div className="p-3 border-t border-slate-800">
          <button
            onClick={() => setUser(null)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-red-600 text-sm transition"
          >
            <LogOut className="w-4 h-4" />
            {t.logout}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-semibold text-lg truncate">
              {t[activeTab] || navItems.find((n) => n.id === activeTab)?.label || t.dashboard}
            </h1>
          </div>
          <button
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-sm font-medium hover:bg-slate-50"
          >
            <Globe className="w-4 h-4 text-orange-600" />
            {lang === 'en' ? 'हिंदी' : 'EN'}
          </button>
        </header>

        <main className="p-4 sm:p-6 space-y-6">
          {activeTab === 'dashboard' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <p className="text-xs text-slate-500">{t.totalStaff}</p>
                  <p className="text-2xl font-bold mt-1">{staff.length}</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <p className="text-xs text-slate-500">{t.totalBeneficiaries}</p>
                  <p className="text-2xl font-bold mt-1">{beneficiaries.length}</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <p className="text-xs text-slate-500">{t.activeProjects}</p>
                  <p className="text-2xl font-bold mt-1">{projects.length}</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <p className="text-xs text-slate-500">{t.budgetUtilized}</p>
                  <p className="text-2xl font-bold mt-1 text-orange-600">
                    {Math.round((totalSpent / totalBudget) * 100)}%
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <h3 className="font-semibold mb-4">{t.finance} (₹ in Thousands)</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="budget" fill="#cbd5e1" name={t.budget} radius={[4, 4, 0, 0]} />
                        <Bar dataKey="spent" fill="#ea580c" name={t.spent} radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <h3 className="font-semibold mb-4">{t.sector} Distribution</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80} label>
                          {pieData.map((entry, idx) => (
                            <Cell key={idx} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'attendance' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-semibold text-lg">{t.markAttendance}</h3>
                <button
                  onClick={handleCaptureGPS}
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium"
                >
                  <MapPin className="w-4 h-4" />
                  {t.captureLocation}
                </button>
                {gpsStatus && (
                  <p className="text-sm text-green-700 bg-green-50 p-2 rounded-lg flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    {gpsStatus} {gps && `(${gps.lat}, ${gps.lng})`}
                  </p>
                )}

                <label className="w-full flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl p-4 cu
