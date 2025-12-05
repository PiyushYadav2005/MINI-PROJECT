import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  CalendarCheck, 
  Users, 
  Utensils, 
  Clock, 
  Search, 
  LogOut, 
  Bell, 
  Menu,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  FileText,
  Filter,
  X,
  Download,
  Paperclip,
  Calendar,
  User,
  Hash,
  MessageSquare,
  Plus,
  Send,
  MoreVertical,
  Phone,
  Video,
  Smile,
  Image as ImageIcon,
  MapPin,
  Tag,
  CheckCircle,
  GraduationCap,
  BookOpen,
  Award,
  Globe,
  ShoppingCart,
  CreditCard,
  Smartphone,
  Loader2,
  Minus,
  PlusCircle,
  Trash2,
  Star,
  ChefHat,
  Info,
  HelpCircle,
  ExternalLink,
  Mail,
  Send as SendIcon
} from 'lucide-react';

// Change the ASSETS constant at the top of App.jsx like this:

import videoBg from './assets/1 Home Page Banner.mp4';
import collegeImage from './assets/2 About ABES.jpg';
import logo from './assets/logo-9.png';
import InitiallostFound from './assets/Bottle.png';

const ASSETS = {
  videoBg: videoBg,
  collegeImage: collegeImage,
  logo: logo
};

// --- MOCK DATA ---
const STUDENT_DIRECTORY = [
  {
    name: "Piyush Yadav",
    course: "B.Tech IT",
    branch: "IT-E",
    semester: "5th",
    admissionNumber: "ABES2025",
    avatar: "https://i.pravatar.cc/150?u=ABES2025",
    email: "piyush.yadav@abes.edu.in",
    phone: "+91 6393535706",
    mentor: "Mr. bharat bharadwaj",
    hometown: "Lucknow",
    clubs: ["Coding Club", "E-Cell"],
    achievements: ["Smart India Hackathon Finalist", "GDSC Speaker"],
    portalPin: "admin",
    attendance: {
      total: 120,
      present: 88,
      absent: 32,
      percentage: 73.3,
      history: [
        { date: "01 Oct", status: "Present", subject: "Data Structures" },
        { date: "02 Oct", status: "Present", subject: "Algorithms" },
        { date: "03 Oct", status: "Absent", subject: "Operating Systems" },
        { date: "04 Oct", status: "Present", subject: "Compiler Design" },
        { date: "05 Oct", status: "Present", subject: "AI & ML" },
      ]
    },
    academics: {
      cgpa: 8.4,
      creditsEarned: 112,
      internships: ["AI Fellow @ InfiData"]
    }
  },
  {
    name: "Aditi Sharma",
    course: "B.Tech CSE",
    branch: "CS-B",
    semester: "6th",
    admissionNumber: "ABES2013",
    avatar: "https://i.pravatar.cc/150?u=ABES2013",
    email: "aditi.sharma@abes.edu.in",
    phone: "+91 91234 55678",
    mentor: "Prof. R K Gupta",
    hometown: "Ghaziabad",
    clubs: ["IEEE Student Chapter"],
    achievements: ["CodeChef 4★", "Devfolio Winner"],
    portalPin: "aditi@25",
    attendance: {
      total: 118,
      present: 102,
      absent: 16,
      percentage: 86.4,
      history: [
        { date: "01 Oct", status: "Present", subject: "Machine Learning" },
        { date: "02 Oct", status: "Present", subject: "Cloud Computing" },
        { date: "03 Oct", status: "Present", subject: "Blockchain" },
        { date: "04 Oct", status: "Absent", subject: "Data Mining" },
        { date: "05 Oct", status: "Present", subject: "Design Thinking" },
      ]
    },
    academics: {
      cgpa: 9.2,
      creditsEarned: 128,
      internships: ["SDE Intern @ Razorpay"]
    }
  },
  {
    name: "Rahul Verma",
    course: "B.Tech ECE",
    branch: "ECE-A",
    semester: "7th",
    admissionNumber: "ABES1890",
    avatar: "https://i.pravatar.cc/150?u=ABES1890",
    email: "rahul.verma@abes.edu.in",
    phone: "+91 90008 11122",
    mentor: "Dr. Mona Saini",
    hometown: "Kanpur",
    clubs: ["Robotics Society"],
    achievements: ["TI Innovation Contest Winner"],
    portalPin: "rahul#90",
    attendance: {
      total: 125,
      present: 92,
      absent: 33,
      percentage: 73.6,
      history: [
        { date: "01 Oct", status: "Absent", subject: "Microprocessors" },
        { date: "02 Oct", status: "Present", subject: "Embedded Systems" },
        { date: "03 Oct", status: "Present", subject: "VLSI Design" },
        { date: "04 Oct", status: "Present", subject: "Signal Processing" },
        { date: "05 Oct", status: "Absent", subject: "Control Theory" },
      ]
    },
    academics: {
      cgpa: 7.6,
      creditsEarned: 142,
      internships: ["Hardware Intern @ Siemens"]
    }
  },
  {
    name: "Neha Singh",
    course: "MBA",
    branch: "MBA-Core",
    semester: "3rd",
    admissionNumber: "ABES3102",
    avatar: "https://i.pravatar.cc/150?u=ABES3102",
    email: "neha.singh@abes.edu.in",
    phone: "+91 98111 66445",
    mentor: "Prof. Tushar Bansal",
    hometown: "New Delhi",
    clubs: ["Marketing Club", "Toastmasters"],
    achievements: ["IIM Case Crackathon Finalist"],
    portalPin: "neha789",
    attendance: {
      total: 90,
      present: 81,
      absent: 9,
      percentage: 90,
      history: [
        { date: "01 Oct", status: "Present", subject: "Business Analytics" },
        { date: "02 Oct", status: "Present", subject: "Financial Modeling" },
        { date: "03 Oct", status: "Present", subject: "Consumer Behavior" },
        { date: "04 Oct", status: "Present", subject: "Strategic Mgmt" },
        { date: "05 Oct", status: "Absent", subject: "Sustainability" },
      ]
    },
    academics: {
      cgpa: 8.9,
      creditsEarned: 54,
      internships: ["Product Intern @ HUL"]
    }
  },
  {
    name: "Mohd Amaan",
    course: "B.Tech IT",
    branch: "IT-E",
    semester: "5th",
    admissionNumber: "ABES2675",
    avatar: "https://i.pravatar.cc/150?u=ABES2675",
    email: "amaan.mohd@abes.edu.in",
    phone: "+91 99555 22011",
    mentor: "Mr bharat bharadwaj ",
    hometown: "Bareilly",
    clubs: ["SAE Baja", "Cricket Team"],
    achievements: ["SAE Supra Finalist"],
    portalPin: "forge420",
    attendance: {
      total: 110,
      present: 30,
      absent: 80,
      percentage: 40.1,
      history: [
        { date: "01 Oct", status: "Present", subject: "Thermodynamics" },
        { date: "02 Oct", status: "Absent", subject: "Fluid Mechanics" },
        { date: "03 Oct", status: "Present", subject: "Manufacturing" },
        { date: "04 Oct", status: "Absent", subject: "Kinematics" },
        { date: "05 Oct", status: "Present", subject: "Material Science" },
      ]
    },
    academics: {
      cgpa: 4.1,
      creditsEarned: 64,
      internships: ["Plant Trainee @ Jindal Steel"]
    }
  },
  {
    name: "Isha Goel",
    course: "BCA",
    branch: "BCA-A",
    semester: "2nd",
    admissionNumber: "ABES4501",
    avatar: "https://i.pravatar.cc/150?u=ABES4501",
    email: "isha.goel@abes.edu.in",
    phone: "+91 90909 80808",
    mentor: "Prof. Anirudh Rao",
    hometown: "Dehradun",
    clubs: ["Design Studio"],
    achievements: ["Behance Rising Talent"],
    portalPin: "isha@2025",
    attendance: {
      total: 80,
      present: 70,
      absent: 10,
      percentage: 87.5,
      history: [
        { date: "01 Oct", status: "Present", subject: "UI Design" },
        { date: "02 Oct", status: "Present", subject: "Data Structures" },
        { date: "03 Oct", status: "Present", subject: "Web Dev" },
        { date: "04 Oct", status: "Absent", subject: "Maths-II" },
        { date: "05 Oct", status: "Present", subject: "Creative Coding" },
      ]
    },
    academics: {
      cgpa: 9.1,
      creditsEarned: 36,
      internships: ["Product Design Intern @ Figma Community"]
    }
  }
];

const CANTEEN_MENU = [
  {
    id: 'br-1',
    name: 'Masala Dosa',
    category: 'Breakfast',
    price: 65,
    wait: '12 mins',
    calories: 320,
    rating: 4.7,
    tags: ['South Indian', 'Vegetarian'],
    availability: '07:30 AM - 11:00 AM',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYH7H-KRy-dnN9To-d5TJu7dKpY3f_nr0w3Q&s'
  },
  {
    id: 'br-2',
    name: 'Loaded Poha Bowl',
    category: 'Breakfast',
    price: 45,
    wait: '8 mins',
    calories: 250,
    rating: 4.5,
    tags: ['Light', 'Vegan'],
    availability: '07:00 AM - 10:30 AM',
    image: 'https://media.istockphoto.com/id/1198052406/photo/poha-a-traditional-indian-breakfastac.jpg?s=612x612&w=0&k=20&c=lAg6L8Co_--s2Zu00kctvAqMj0qN3xGRDjIIDeBj1nM='
  },
  {
    id: 'ln-1',
    name: 'North Indian Thali',
    category: 'Lunch',
    price: 110,
    wait: '15 mins',
    calories: 690,
    rating: 4.6,
    tags: ['Chef Special'],
    availability: '12:00 PM - 03:30 PM',
    image: 'https://in.pinterest.com/sunishkabagchi/north-indian-thali/'
  },
  {
    id: 'ln-2',
    name: 'Paneer Tikka Wrap',
    category: 'Lunch',
    price: 80,
    wait: '10 mins',
    calories: 410,
    rating: 4.4,
    tags: ['High Protein'],
    availability: '11:30 AM - 05:00 PM',
    image: 'https://images.unsplash.com/photo-1608039829574-9bc43c8a9554?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sn-1',
    name: 'Peri Peri Fries',
    category: 'Snacks',
    price: 60,
    wait: '7 mins',
    calories: 380,
    rating: 4.3,
    tags: ['Crispy', 'Student Fav'],
    availability: 'All day',
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sn-2',
    name: 'Cheese Grilled Sandwich',
    category: 'Snacks',
    price: 70,
    wait: '9 mins',
    calories: 450,
    rating: 4.8,
    tags: ['Best Seller'],
    availability: 'All day',
    image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'bv-1',
    name: 'Cold Coffee Frappe',
    category: 'Beverages',
    price: 75,
    wait: '5 mins',
    calories: 210,
    rating: 4.9,
    tags: ['Iced', 'Top Rated'],
    availability: '10:00 AM - 08:00 PM',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'bv-2',
    name: 'Fresh Lime Soda',
    category: 'Beverages',
    price: 40,
    wait: '4 mins',
    calories: 95,
    rating: 4.2,
    tags: ['Refreshing'],
    availability: 'All day',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=600&q=80'
  }
];

const EXTENDED_NOTICES = [
  { 
    id: 1, 
    title: "Mid-Term Examination Schedule - Oct 2025", 
    category: "Exams", 
    date: "2 hrs ago",
    author: "Controller of Exams",
    content: "The mid-term examinations for B.Tech 6th Semester will commence from 20th October. Please download the attached PDF for the detailed datesheet and seating plan.",
    hasAttachment: true,
    isNew: true
  },
  { 
    id: 2, 
    title: "Technovation 2025: Registration Open", 
    category: "Events", 
    date: "5 hrs ago",
    author: "Student Council",
    content: "We are excited to announce the annual tech fest 'Technovation'. Events include Hackathons, Robo-Wars, and Coding Sprints. Register before 15th Oct.",
    hasAttachment: true,
    isNew: true
  },
  { 
    id: 3, 
    title: "Library Due Date Extended", 
    category: "Circulars", 
    date: "1 day ago",
    author: "Chief Librarian",
    content: "Due to the upcoming holidays, the return date for all books issued between Oct 1st and Oct 5th has been extended by 7 days. No late fees will be charged.",
    hasAttachment: false,
    isNew: false
  },
];

const INITIAL_CHANNELS = [
  { id: 'c1', name: 'general-updates', type: 'public', unread: 0 },
  { id: 'c2', name: 'doubt-clearing', type: 'public', unread: 3 },
  { id: 'c3', name: 'hackathon-ideas', type: 'public', unread: 0 },
  { id: 'c4', name: 'placement-prep', type: 'public', unread: 5 },
];

const INITIAL_GROUPS = [
  { id: 'g1', name: 'Final Year Project', type: 'private', members: 4 },
  { id: 'g2', name: 'Coding Club Core', type: 'private', members: 12 },
];

const INITIAL_MESSAGES = {
  'c1': [
    { id: 1, sender: 'Admin', text: 'Welcome to the ABES Community Channel!', time: '10:00 AM', isMe: false, avatar: ASSETS.logo },
    { id: 2, sender: 'Rohan (CS-A)', text: 'Is the canteen open today?', time: '10:05 AM', isMe: false, avatar: 'https://i.pravatar.cc/150?u=rohan' },
  ],
  'c2': [
    { id: 1, sender: 'Priya (CS-B)', text: 'Can someone explain Dijkstra algorithm?', time: '11:20 AM', isMe: false, avatar: 'https://i.pravatar.cc/150?u=priya' },
  ]
};

const INITIAL_LOST_FOUND = [
  {
    id: 1,
    type: 'LOST',
    title: 'Blue Water Bottle',
    description: 'Milton brand, blue color, left in Room 204 during CS lecture.',
    location: 'Bhabha Block, Room 204',
    date: 'Today, 10:30 AM',
    contact: '9876543210',
    image: 'Bottle.png',
    status: 'ACTIVE'
  },
  {
    id: 2,
    type: 'FOUND',
    title: 'Scientific Calculator',
    description: 'Casio fx-991EX found near the library stairs.',
    location: 'Library Entrance',
    date: 'Yesterday, 2:00 PM',
    contact: 'Submit to Admin Office',
    image: 'calculator.png',
    status: 'ACTIVE'
  },
  {
    id: 3,
    type: 'LOST',
    title: 'ID Card (B.Tech 1st Year)',
    description: 'Name: Rahul Verma. Lost somewhere in the playground.',
    location: 'Sports Ground',
    date: '2 days ago',
    contact: '8877665544',
    image: 'id card.png',
    status: 'CLAIMED'
  }
];

export default function App() {
  const [view, setView] = useState('intro'); // 'intro', 'login', 'dashboard'
  const [user, setUser] = useState(null);

  // Auto-advance intro after 6.5 seconds
  useEffect(() => {
    if (view === 'intro') {
      const timer = setTimeout(() => setView('login'), 6500);
      return () => clearTimeout(timer);
    }
  }, [view]);

  const handleLogin = (credentials) => {
    const admNo = credentials.admNo?.trim().toUpperCase();
    const foundStudent = STUDENT_DIRECTORY.find(
      (student) => student.admissionNumber.toUpperCase() === admNo
    );

    if (foundStudent && credentials.password === foundStudent.portalPin) {
      setUser(foundStudent);
      setView('dashboard');
    } else {
      const sample = STUDENT_DIRECTORY[0];
      alert(`Invalid credentials! Try ${sample.admissionNumber} / ${sample.portalPin}`);
    }
  };

  return (
    <div className="w-full h-screen bg-neutral-900 text-white overflow-hidden font-sans selection:bg-red-900 selection:text-white">
      <AnimatePresence mode="wait">
        
        {/* 1. INTRO ANIMATION VIEW */}
        {view === 'intro' && (
          <IntroSequence key="intro" onComplete={() => setView('login')} />
        )}

        {/* 2. LOGIN VIEW */}
        {view === 'login' && (
          <LoginPage key="login" onLogin={handleLogin} loginHint={STUDENT_DIRECTORY[0]} />
        )}

        {/* 3. DASHBOARD VIEW */}
        {view === 'dashboard' && user && (
          <DashboardLayout 
            key="dashboard" 
            user={user} 
            onLogout={() => setView('login')} 
            students={STUDENT_DIRECTORY}
          />
        )}
      
      </AnimatePresence>
    </div>
  );
}

// --- COMPONENT: CINEMATIC INTRO SEQUENCE ---
function IntroSequence({ onComplete }) {
  const text = "ABES ENGINEERING COLLEGE";
  const words = text.split(" ");

  return (
    <motion.div 
      className="relative w-full h-full flex flex-col items-center justify-center bg-black overflow-hidden"
      onClick={onComplete}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* 1. Full Screen Background Image with Zoom Effect */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1, filter: "brightness(0)" }}
        animate={{ scale: 1, filter: "brightness(0.6)" }}
        transition={{ duration: 6, ease: "easeOut" }}
      >
        <img 
          src={ASSETS.collegeImage} 
          alt="ABES Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-80" />
      </motion.div>

      {/* 2. Text Animation */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Logo */}
        <motion.img 
          src={ASSETS.logo} 
          className="w-24 h-24 mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          initial={{ opacity: 0, y: 20, rotate: -10 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.5, duration: 1, type: "spring" }}
        />

        {/* Staggered Text Reveal */}
        <h1 className="flex flex-wrap justify-center gap-x-4 text-4xl md:text-7xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-amber-500 to-white uppercase font-serif text-center px-4">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 1 + i * 0.3, duration: 1, ease: "easeOut" }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.div 
          className="h-[1px] bg-gradient-to-r from-transparent via-red-500 to-transparent w-0 mt-6"
          animate={{ w: "60%", width: ["0%", "80%", "60%"] }}
          transition={{ delay: 2.5, duration: 1.5, ease: "easeInOut" }}
        />

        <motion.p 
          className="mt-6 text-neutral-300 text-sm md:text-lg tracking-[0.5em] uppercase font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 1 }}
        >
          Excellence • Innovation • Leadership
        </motion.p>
      </div>

      <motion.div 
        className="absolute bottom-10 text-[10px] text-neutral-500 tracking-widest flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4 }}
      >
        <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
        SYSTEM INITIALIZING...
      </motion.div>
    </motion.div>
  );
}

// --- COMPONENT: LOGIN PAGE ---
function LoginPage({ onLogin, loginHint }) {
  const [admNo, setAdmNo] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ admNo, password });
  };

  return (
    <motion.div 
      className="relative w-full h-full flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ y: -50, opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Background Video */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <video 
          autoPlay 
          loop 
          muted 
          className="w-full h-full object-cover scale-105 blur-sm brightness-50"
          src={ASSETS.videoBg}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Login Card */}
      <motion.div 
        className="relative z-10 w-full max-w-md p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-red-900/80 rounded-full flex items-center justify-center shadow-inner ring-1 ring-red-500/50">
             <img src={ASSETS.logo} alt="Logo" className="w-10 h-10" />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-center text-white mb-1 tracking-wide">STUDENT PORTAL</h2>
        <p className="text-center text-neutral-400 text-sm mb-8">Sign in to access your dashboard</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-red-400 font-semibold ml-1">Admission Number</label>
            <input 
              type="text" 
              value={admNo}
              onChange={(e) => setAdmNo(e.target.value)}
              placeholder="e.g. ABES2025"
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-red-400 font-semibold ml-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="India@123"
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all"
            />
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-red-700 to-red-900 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-red-900/50 transition-all mt-4"
          >
            SECURE LOGIN
          </motion.button>
        </form>

        <div className="mt-6 text-center space-y-3">
          <p className="text-xs text-neutral-500">
            Forgot Password? Contact <span className="text-red-400 cursor-pointer hover:underline">Admin Block</span>
          </p>
          <div className="text-[10px] text-neutral-400">
            Search the full student directory once you login.
          </div>
          <div className="text-[10px] text-neutral-600 border-t border-white/5 pt-4">
            System Demo Creds: {loginHint?.admissionNumber} / {loginHint?.portalPin}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// --- COMPONENT: INFO & SUPPORT MODAL ---
function InfoSupportModal({ onClose }) {
  const [feedbackForm, setFeedbackForm] = useState({
    name: '',
    email: '',
    message: '',
    rating: 0,
    category: 'general'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFeedbackForm(prev => ({ ...prev, [name]: value }));
  };

  const handleRatingClick = (rating) => {
    setFeedbackForm(prev => ({ ...prev, rating }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!feedbackForm.name.trim() || !feedbackForm.email.trim() || !feedbackForm.message.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    if (!feedbackForm.email.includes('@')) {
      alert('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Feedback submitted:', feedbackForm);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Reset form after 2 seconds
      setTimeout(() => {
        setFeedbackForm({
          name: '',
          email: '',
          message: '',
          rating: 0,
          category: 'general'
        });
        setSubmitSuccess(false);
      }, 2000);
    }, 1500);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-[#0f0f0f] w-full max-w-2xl max-h-[90vh] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-red-900/20 to-orange-900/20">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Info size={24} className="text-red-500" />
              Info & Support
            </h2>
            <p className="text-xs text-neutral-400 mt-1">About the Developer & Feedback</p>
          </div>
          <button 
            onClick={onClose} 
            className="text-neutral-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
          {/* Creator Information Section */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <User size={20} className="text-red-500" />
              Developer Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-red-500 to-orange-500 flex items-center justify-center text-2xl font-bold text-white">
                  PY
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-white">PIYUSH YADAV</h4>
                  <p className="text-sm text-neutral-400 mt-1">B.Tech - IT Branch</p>
                  <p className="text-sm text-neutral-400">3rd Year</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <a
                  href="https://www.linkedin.com/in/piyush-yadav-195279261/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 hover:border-red-500/50 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center">
                    <Globe size={20} className="text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-neutral-500">LinkedIn</p>
                    <p className="text-sm text-white group-hover:text-red-400 transition-colors">View Profile</p>
                  </div>
                  <ExternalLink size={16} className="text-neutral-500 group-hover:text-red-400" />
                </a>

                <a
                  href="https://github.com/PiyushYadav2005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 hover:border-red-500/50 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-purple-600/20 flex items-center justify-center">
                    <Globe size={20} className="text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-neutral-500">GitHub</p>
                    <p className="text-sm text-white group-hover:text-red-400 transition-colors">View Profile</p>
                  </div>
                  <ExternalLink size={16} className="text-neutral-500 group-hover:text-red-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Feedback Form Section */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <MessageSquare size={20} className="text-red-500" />
              Feedback Form
            </h3>
            <p className="text-xs text-neutral-400 mb-6">We'd love to hear your thoughts! Your feedback helps us improve.</p>

            {submitSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-500/20 border border-green-500/50 rounded-xl p-6 text-center"
              >
                <CheckCircle size={48} className="text-green-400 mx-auto mb-3" />
                <h4 className="text-lg font-semibold text-green-400 mb-2">Thank You!</h4>
                <p className="text-sm text-neutral-300">Your feedback has been submitted successfully.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-neutral-500 mb-2 block">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={feedbackForm.name}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-red-500/50 transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-neutral-500 mb-2 block">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={feedbackForm.email}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-red-500/50 transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-neutral-500 mb-2 block">
                    Category
                  </label>
                  <select
                    name="category"
                    value={feedbackForm.category}
                    onChange={handleInputChange}
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-red-500/50 transition-colors"
                  >
                    <option value="general">General Feedback</option>
                    <option value="bug">Bug Report</option>
                    <option value="feature">Feature Request</option>
                    <option value="suggestion">Suggestion</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-neutral-500 mb-2 block">
                    Rating
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => handleRatingClick(star)}
                        className={`p-2 rounded-lg transition-all ${
                          feedbackForm.rating >= star
                            ? 'bg-red-500/20 text-red-400'
                            : 'bg-white/5 text-neutral-500 hover:bg-white/10'
                        }`}
                      >
                        <Star size={20} className={feedbackForm.rating >= star ? 'fill-current' : ''} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-neutral-500 mb-2 block">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={feedbackForm.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-red-500/50 transition-colors resize-none"
                    placeholder="Share your thoughts, suggestions, or report any issues..."
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 px-4 py-3 rounded-xl border border-white/10 text-sm text-neutral-400 hover:text-white hover:border-white/30 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`flex-1 px-6 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 ${
                      isSubmitting
                        ? 'bg-neutral-700 text-neutral-300 cursor-not-allowed'
                        : 'bg-gradient-to-r from-red-600 to-orange-600 text-white hover:from-red-700 hover:to-orange-700'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <SendIcon size={16} />
                        Submit Feedback
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// --- COMPONENT: DASHBOARD LAYOUT ---
function DashboardLayout({ user, onLogout, students }) {
  const [activeTab, setActiveTab] = useState('attendance');
  const [showInfoModal, setShowInfoModal] = useState(false);

  const renderContent = () => {
    switch(activeTab) {
      case 'attendance': return <AttendancePanel user={user} />;
      case 'notices': return <NoticeBoardPanel />;
      case 'community': return <CommunityPanel user={user} />;
      case 'lostfound': return <LostFoundPanel user={user} />;
      case 'directory': return <StudentDirectoryPanel students={students} loggedInStudent={user} />;
      case 'canteen': return <CanteenPanel user={user} />;
      default: return (
        <div className="h-[60vh] flex flex-col items-center justify-center text-neutral-600 border border-dashed border-white/10 rounded-2xl">
           <Clock size={48} className="mb-4 opacity-50" />
           <h3 className="text-xl">Module Under Construction</h3>
           <p className="text-sm mt-2">The {activeTab} module will be available in Phase 2.</p>
        </div>
      );
    }
  };

  return (
    <motion.div 
      className="flex h-screen bg-[#0a0a0a] text-neutral-200"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Vertical Taskbar / Sidebar */}
      <aside className="w-24 md:w-64 bg-[#0f0f0f] border-r border-white/5 flex flex-col justify-between py-6 relative z-20 shadow-2xl">
        <div>
          <div className="flex items-center gap-3 px-6 mb-10">
            <img src={ASSETS.logo} className="w-8 h-8 opacity-80" />
            <span className="text-lg font-bold tracking-wider hidden md:block text-white">ABES<span className="text-red-600">ERP</span></span>
          </div>

          <nav className="space-y-2 px-3">
            <SidebarItem icon={<CalendarCheck size={20} />} label="Attendance" active={activeTab === 'attendance'} onClick={() => setActiveTab('attendance')} />
            <SidebarItem icon={<LayoutDashboard size={20} />} label="Directory" active={activeTab === 'directory'} onClick={() => setActiveTab('directory')} />
            <SidebarItem icon={<FileText size={20} />} label="Notices" active={activeTab === 'notices'} onClick={() => setActiveTab('notices')} />
            <SidebarItem icon={<Users size={20} />} label="Community" active={activeTab === 'community'} onClick={() => setActiveTab('community')} />
            <SidebarItem icon={<Utensils size={20} />} label="Canteen" active={activeTab === 'canteen'} onClick={() => setActiveTab('canteen')} />
            <SidebarItem icon={<Search size={20} />} label="Lost & Found" active={activeTab === 'lostfound'} onClick={() => setActiveTab('lostfound')} />
          </nav>
        </div>

        <div className="px-3">
          <div className="hidden md:flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl mb-4 border border-white/5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-red-500 to-orange-500 flex items-center justify-center text-xs font-bold text-white">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user.name}</p>
              <p className="text-xs text-neutral-500 truncate">{user.admissionNumber}</p>
            </div>
          </div>
          <SidebarItem icon={<LogOut size={20} />} label="Logout" active={false} onClick={onLogout} isDestructive />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative bg-[#0a0a0a] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900 via-[#0a0a0a] to-black">
        {/* Top Header */}
        <header className="sticky top-0 z-10 backdrop-blur-md bg-black/20 border-b border-white/5 px-8 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-light text-white uppercase tracking-wide">
              {activeTab === 'attendance' 
                ? 'Attendance Tracker' 
                : activeTab === 'directory'
                ? 'Smart Student Directory'
                : activeTab === 'notices' 
                ? 'Smart Notice Board' 
                : activeTab === 'community' 
                ? 'Community Hub' 
                : activeTab === 'lostfound' 
                ? 'Lost & Found Desk' 
                : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h2>
            <p className="text-xs text-neutral-500">Welcome back, {user.name}</p>
          </div>
          <div className="flex items-center gap-4">
             <button
               onClick={() => setShowInfoModal(true)}
               className="text-neutral-400 hover:text-white transition-colors flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/5"
               title="Info & Support"
             >
               <Info size={20} />
               <span className="text-xs hidden md:inline">Info & Support</span>
             </button>
             <div className="h-8 w-[1px] bg-white/10"></div>
             <div className="relative">
                <Bell size={20} className="text-neutral-400 hover:text-white cursor-pointer transition-colors" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
             </div>
             <div className="h-8 w-[1px] bg-white/10"></div>
             <p className="text-xs font-mono text-neutral-500">{new Date().toDateString()}</p>
          </div>
        </header>

        <div className="p-8">
           {renderContent()}
        </div>
      </main>

      {/* Info & Support Modal */}
      <AnimatePresence>
        {showInfoModal && (
          <InfoSupportModal onClose={() => setShowInfoModal(false)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function SidebarItem({ icon, label, active, onClick, isDestructive }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden ${
        active 
          ? 'bg-red-900/20 text-red-500 shadow-[0_0_20px_rgba(220,38,38,0.1)]' 
          : isDestructive 
            ? 'text-neutral-500 hover:text-red-400 hover:bg-red-900/10'
            : 'text-neutral-500 hover:text-neutral-200 hover:bg-white/5'
      }`}
    >
      {active && <motion.div layoutId="activeTab" className="absolute left-0 top-0 bottom-0 w-1 bg-red-500" />}
      <span className="relative z-10">{icon}</span>
      <span className="hidden md:block text-sm font-medium relative z-10">{label}</span>
      {active && (
         <ChevronRight size={14} className="ml-auto opacity-50 hidden md:block" />
      )}
    </button>
  );
}

// --- COMPONENT: STUDENT DIRECTORY PANEL ---
function StudentDirectoryPanel({ students, loggedInStudent }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [branchFilter, setBranchFilter] = useState('ALL');
  const [semesterFilter, setSemesterFilter] = useState('ALL');
  const [selectedStudent, setSelectedStudent] = useState(loggedInStudent || students[0]);

  const uniqueBranches = ['ALL', ...new Set(students.map((s) => s.branch))];
  const uniqueSemesters = ['ALL', ...new Set(students.map((s) => s.semester))];
  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredStudents = students.filter((student) => {
    const matchesBranch = branchFilter === 'ALL' || student.branch === branchFilter;
    const matchesSemester = semesterFilter === 'ALL' || student.semester === semesterFilter;
    const matchesSearch =
      !normalizedSearch ||
      [student.name, student.admissionNumber, student.branch, student.email, student.course]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(normalizedSearch));
    return matchesBranch && matchesSemester && matchesSearch;
  }).sort((a, b) => a.name.localeCompare(b.name));

  useEffect(() => {
    if (
      !selectedStudent || 
      !filteredStudents.some((s) => s.admissionNumber === selectedStudent.admissionNumber)
    ) {
      setSelectedStudent(filteredStudents[0] || null);
    }
  }, [branchFilter, semesterFilter, searchTerm, students, filteredStudents]);

  const directoryStats = {
    total: students.length,
    onWatchlist: students.filter((s) => s.attendance.percentage < 75).length,
    toppers: students.filter((s) => s.academics.cgpa >= 8.5).length,
  };

  return (
    <div className="flex gap-6 h-[calc(100vh-140px)]">
      {/* LEFT: Filters & List */}
      <div className="w-full md:w-80 lg:w-96 bg-[#0f0f0f] border border-white/5 rounded-2xl p-5 flex flex-col shadow-2xl">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">Directory</p>
          <h3 className="text-2xl font-semibold text-white mt-2">Search Students</h3>
        </div>

        <div className="mt-6 space-y-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
            <input 
              type="text"
              placeholder="Name, Admission no. or email"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-red-500/60 transition-colors"
            />
          </div>

          <div>
            <p className="text-[10px] uppercase text-neutral-500 mb-2 tracking-wider">Branch</p>
            <div className="flex flex-wrap gap-2">
              {uniqueBranches.map((branch) => (
                <button
                  key={branch}
                  onClick={() => setBranchFilter(branch)}
                  className={`px-3 py-1.5 rounded-full text-[11px] border transition-all ${
                    branchFilter === branch
                      ? 'bg-red-600 text-white border-red-500 shadow-[0_0_10px_rgba(220,38,38,0.3)]'
                      : 'text-neutral-400 border-white/10 hover:text-white hover:border-white/20'
                  }`}
                >
                  {branch}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase text-neutral-500 mb-2 tracking-wider">Semester</p>
            <div className="flex flex-wrap gap-2">
              {uniqueSemesters.map((sem) => (
                <button
                  key={sem}
                  onClick={() => setSemesterFilter(sem)}
                  className={`px-3 py-1.5 rounded-full text-[11px] border transition-all ${
                    semesterFilter === sem
                      ? 'bg-white text-black border-white'
                      : 'text-neutral-400 border-white/10 hover:text-white hover:border-white/20'
                  }`}
                >
                  {sem}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
          <div className="bg-white/5 rounded-xl py-3 border border-white/5">
            <p className="text-[10px] uppercase tracking-widest text-neutral-500">Total</p>
            <p className="text-xl font-bold text-white">{directoryStats.total}</p>
          </div>
          <div className="bg-red-900/20 rounded-xl py-3 border border-red-500/20">
            <p className="text-[10px] uppercase tracking-widest text-neutral-500">Watchlist</p>
            <p className="text-xl font-bold text-red-400">{directoryStats.onWatchlist}</p>
          </div>
          <div className="bg-emerald-900/20 rounded-xl py-3 border border-emerald-500/20">
            <p className="text-[10px] uppercase tracking-widest text-neutral-500">Top 8.5+</p>
            <p className="text-xl font-bold text-emerald-400">{directoryStats.toppers}</p>
          </div>
        </div>

        <div className="mt-6 flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar">
          {filteredStudents.length === 0 && (
            <div className="text-center text-neutral-600 text-sm border border-dashed border-white/10 rounded-xl py-8 px-4">
              No student matched your search criteria.
            </div>
          )}
          {filteredStudents.map((student) => (
            <button
              key={student.admissionNumber}
              onClick={() => setSelectedStudent(student)}
              className={`w-full text-left p-4 rounded-xl border transition-all relative overflow-hidden ${
                selectedStudent?.admissionNumber === student.admissionNumber
                  ? 'bg-white/10 border-white/20'
                  : 'bg-black/20 border-white/5 hover:border-white/15'
              }`}
            >
              <div className="flex items-center gap-3">
                <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-white">{student.name}</p>
                  <p className="text-[11px] uppercase tracking-wide text-neutral-500">{student.admissionNumber}</p>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-[10px] text-neutral-500 mb-1">
                  <span>{student.branch}</span>
                  <span>{student.attendance.percentage}%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${student.attendance.percentage >= 75 ? 'bg-emerald-500' : 'bg-red-500'}`} 
                    style={{ width: `${student.attendance.percentage}%` }}
                  ></div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT: Detail */}
      <div className="flex-1 bg-[#0f0f0f] border border-white/5 rounded-2xl p-8 shadow-2xl overflow-y-auto custom-scrollbar">
        {!selectedStudent ? (
          <div className="h-full flex flex-col items-center justify-center text-neutral-600 border border-dashed border-white/10 rounded-2xl">
            <Users size={48} className="mb-4" />
            <p className="text-sm">Select a student to view details</p>
          </div>
        ) : (
          <>
            <div className="flex flex-col lg:flex-row gap-6 items-start">
              <div className="flex items-center gap-5">
                <img src={selectedStudent.avatar} alt={selectedStudent.name} className="w-24 h-24 rounded-2xl object-cover ring-2 ring-white/10" />
                <div>
                  <p className="text-xs uppercase tracking-[0.5em] text-neutral-500">Profile</p>
                  <h2 className="text-3xl font-bold text-white">{selectedStudent.name}</h2>
                  <p className="text-sm text-neutral-400 mt-1">{selectedStudent.course} • {selectedStudent.branch}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-white/10">
                      {selectedStudent.semester} Sem
                    </span>
                    <span className={`text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border ${
                      selectedStudent.attendance.percentage >= 75 ? 'border-emerald-500/40 text-emerald-400' : 'border-red-500/40 text-red-400'
                    }`}>
                      {selectedStudent.attendance.percentage >= 75 ? 'Regular' : 'Attendance Risk'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <p className="text-[10px] uppercase tracking-widest text-neutral-500">Attendance</p>
                  <p className="text-3xl font-bold text-white">{selectedStudent.attendance.percentage}%</p>
                </div>
                <div className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <p className="text-[10px] uppercase tracking-widest text-neutral-500">CGPA</p>
                  <p className="text-3xl font-bold text-white">{selectedStudent.academics.cgpa}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="col-span-1 bg-black/30 border border-white/5 rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <GraduationCap size={20} className="text-red-400" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-neutral-500">Academic Info</p>
                    <p className="text-sm text-white">{selectedStudent.course}</p>
                  </div>
                </div>
                <div className="text-xs text-neutral-400 space-y-2">
                  <p>Mentor: <span className="text-white">{selectedStudent.mentor}</span></p>
                  <p>Credits Earned: {selectedStudent.academics.creditsEarned}</p>
                  <p>Internships: {selectedStudent.academics.internships.join(', ')}</p>
                </div>
              </div>

              <div className="col-span-1 bg-black/30 border border-white/5 rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <Phone size={20} className="text-emerald-400" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-neutral-500">Contact</p>
                    <p className="text-sm text-white">Reach Student</p>
                  </div>
                </div>
                <div className="text-xs text-neutral-400 space-y-2">
                  <p><strong className="text-white/80">Email:</strong> {selectedStudent.email}</p>
                  <p><strong className="text-white/80">Phone:</strong> {selectedStudent.phone}</p>
                  <p><strong className="text-white/80">Hometown:</strong> {selectedStudent.hometown}</p>
                </div>
              </div>

              <div className="col-span-1 bg-black/30 border border-white/5 rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <Award size={20} className="text-amber-400" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-neutral-500">Highlights</p>
                    <p className="text-sm text-white">Clubs & Achievements</p>
                  </div>
                </div>
                <div className="text-xs text-neutral-400 space-y-2">
                  <div>
                    <p className="text-neutral-500">Clubs</p>
                    <p className="text-white">{selectedStudent.clubs.join(', ')}</p>
                  </div>
                  <div>
                    <p className="text-neutral-500">Achievements</p>
                    <p className="text-white">{selectedStudent.achievements.join(', ')}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-black/30 border border-white/5 rounded-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.5em] text-neutral-500">Attendance Trail</p>
                  <h3 className="text-xl font-semibold text-white">Last 5 Lectures</h3>
                </div>
                <BookOpen size={20} className="text-neutral-500" />
              </div>
              <div className="space-y-4">
                {selectedStudent.attendance.history.map((record, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className={`w-2 h-10 rounded-full ${record.status === 'Present' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                    <div className="flex-1">
                      <p className="text-sm text-white">{record.subject}</p>
                      <p className="text-xs text-neutral-500">{record.date}</p>
                    </div>
                    <span className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider ${
                      record.status === 'Present' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {record.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// --- COMPONENT: CANTEEN PANEL ---
function CanteenPanel({ user }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState({});
  const [orderNotes, setOrderNotes] = useState('');
  const [orderStatus, setOrderStatus] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [paymentReference, setPaymentReference] = useState('');
  const [paymentError, setPaymentError] = useState(null);
  const [pendingOrder, setPendingOrder] = useState(null);
  const [isPaying, setIsPaying] = useState(false);

  const categories = ['All', 'Breakfast', 'Lunch', 'Snacks', 'Beverages'];
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const paymentMethods = [
    {
      id: 'upi',
      title: 'UPI Pay',
      description: 'Scan QR / enter UPI ID',
      icon: <Smartphone size={18} className="text-emerald-400" />
    },
    {
      id: 'card',
      title: 'Card (Visa / RuPay)',
      description: 'Tap campus POS',
      icon: <CreditCard size={18} className="text-red-400" />
    }
  ];

  const filteredMenu = CANTEEN_MENU.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = !normalizedSearch || item.name.toLowerCase().includes(normalizedSearch);
    return matchesCategory && matchesSearch;
  });

  const cartItems = Object.entries(cart).map(([id, qty]) => {
    const item = CANTEEN_MENU.find((menuItem) => menuItem.id === id);
    return item ? { item, qty } : null;
  }).filter(Boolean);

  const subtotal = cartItems.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0);
  const taxes = parseFloat((subtotal * 0.05).toFixed(2));
  const serviceFee = subtotal > 0 ? 10 : 0;
  const grandTotal = parseFloat((subtotal + taxes + serviceFee).toFixed(2));

  const handleAddToCart = (id) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setOrderStatus(null);
  };

  const handleUpdateQuantity = (id, delta) => {
    setCart((prev) => {
      const next = { ...prev, [id]: (prev[id] || 0) + delta };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  };

  const handlePlaceOrder = () => {
    if (!cartItems.length) {
      setOrderStatus({ type: 'error', message: 'Add at least one item to place an order.' });
      return;
    }
    const orderId = `ORD-${Date.now().toString().slice(-5)}`;
    setPendingOrder({
      id: orderId,
      total: Number(grandTotal.toFixed(2)),
      items: cartItems,
      notes: orderNotes
    });
    setOrderStatus(null);
    setShowPaymentModal(true);
    setPaymentError(null);
  };

  const paymentReady = selectedMethod === 'upi'
    ? paymentReference.trim().includes('@') && paymentReference.trim().length >= 6
    : paymentReference.trim().length >= 4;
  const paymentInputLabel = selectedMethod === 'upi' ? 'UPI ID' : 'Card Last 4 Digits';
  const paymentPlaceholder = selectedMethod === 'upi' ? 'e.g. piyush@oksbi' : '1234';
  const paymentInputHint = selectedMethod === 'upi'
    ? 'Use registered UPI handle for instant confirmation.'
    : 'Physical card tap will be simulated after confirming.';

  const handleConfirmPayment = () => {
    if (!pendingOrder) return;
    if (!paymentReady) {
      setPaymentError(selectedMethod === 'upi' ? 'Enter a valid UPI ID (eg: name@bank).' : 'Enter last 4 card digits.');
      return;
    }
    setPaymentError(null);
    setIsPaying(true);
    setTimeout(() => {
      setOrderStatus({
        type: 'success',
        message: `Payment received for ${pendingOrder.id}. Pickup in ~12 mins.`,
        total: pendingOrder.total
      });
      setCart({});
      setOrderNotes('');
      setShowPaymentModal(false);
      setPendingOrder(null);
      setPaymentReference('');
      setSelectedMethod('upi');
      setIsPaying(false);
    }, 1400);
  };

  const handleCancelPayment = () => {
    setShowPaymentModal(false);
    setPendingOrder(null);
    setPaymentReference('');
    setPaymentError(null);
    setIsPaying(false);
  };

  useEffect(() => {
    setPaymentReference('');
    setPaymentError(null);
  }, [selectedMethod, showPaymentModal]);

  const highlightedItems = CANTEEN_MENU.filter((item) => item.rating >= 4.7).slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-red-900/40 to-black border border-white/10 rounded-2xl p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-neutral-400">Campus Canteen</p>
          <h2 className="text-3xl font-bold text-white mt-2 flex items-center gap-2">
            <ChefHat size={28} className="text-red-400" /> Taste Lab Menu
          </h2>
          <p className="text-sm text-neutral-300 mt-2 max-w-2xl">
            Live status: 18 chefs on duty • Average prep time 11 mins • Cashless ordering enabled for student ID {user.admissionNumber}.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-white/80">
          <div className="px-4 py-2 rounded-xl bg-white/10 border border-white/10 text-center">
            <p className="text-[10px] uppercase tracking-widest text-neutral-400">Served today</p>
            <p className="text-lg font-bold">648 plates</p>
          </div>
          <div className="px-4 py-2 rounded-xl bg-white/10 border border-white/10 text-center">
            <p className="text-[10px] uppercase tracking-widest text-neutral-400">Top Rated</p>
            <p className="text-lg font-bold">Cold Coffee</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Menu Column */}
        <div className="lg:col-span-2 bg-[#0f0f0f] border border-white/5 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 text-xs rounded-full border transition-all ${
                    activeCategory === cat
                      ? 'bg-red-600 text-white border-red-500 shadow-[0_0_10px_rgba(220,38,38,0.3)]'
                      : 'text-neutral-400 border-white/10 hover:text-white hover:border-white/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-600" size={16} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search menu..."
                className="w-full bg-black/50 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-red-500/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredMenu.map((item) => (
              <div
                key={item.id}
                className="bg-black/30 border border-white/5 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="h-36 w-full overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-semibold text-white">{item.name}</h4>
                      <p className="text-xs uppercase tracking-widest text-neutral-500">{item.category}</p>
                    </div>
                    <span className="text-sm font-bold text-emerald-400">₹{item.price}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-neutral-400 mt-3">
                    <span className="flex items-center gap-1"><Clock size={12} /> {item.wait}</span>
                    <span className="flex items-center gap-1"><Star size={12} className="text-amber-400" /> {item.rating}</span>
                    <span>{item.calories} kcal</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border border-white/10 text-neutral-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-neutral-500 mt-3">Available: {item.availability}</p>
                  <button
                    onClick={() => handleAddToCart(item.id)}
                    className="mt-4 flex items-center justify-center gap-2 bg-white text-black rounded-xl py-2 text-sm font-semibold hover:bg-neutral-200 transition-colors"
                  >
                    <ShoppingCart size={16} /> Add to order
                  </button>
                </div>
              </div>
            ))}
            {!filteredMenu.length && (
              <div className="col-span-full border border-dashed border-white/10 rounded-2xl p-10 text-center text-neutral-500">
                No dishes match your search filters.
              </div>
            )}
          </div>
        </div>

        {/* Order Summary Column */}
        <div className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <ShoppingCart size={18} /> Your Order
            </h3>
            <span className="text-xs text-neutral-500">{cartItems.length} items</span>
          </div>

          {orderStatus && (
            <div className={`mb-4 p-3 rounded-xl text-sm border ${
              orderStatus.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                : 'bg-red-500/10 border-red-500/40 text-red-300'
            }`}>
              {orderStatus.message}
              {orderStatus.total && (
                <div className="text-xs text-white/70 mt-1">Paid: ₹{orderStatus.total}</div>
              )}
            </div>
          )}

          <div className="flex-1 space-y-4 overflow-y-auto pr-1 custom-scrollbar">
            {cartItems.length === 0 && (
              <div className="text-sm text-neutral-500 border border-dashed border-white/10 rounded-xl py-8 text-center">
                Add dishes to start your order.
              </div>
            )}
            {cartItems.map(({ item, qty }) => (
              <div key={item.id} className="p-4 rounded-xl bg-black/30 border border-white/5">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-white text-sm font-semibold">{item.name}</p>
                    <p className="text-[11px] text-neutral-500">₹{item.price} • {item.wait}</p>
                  </div>
                  <button onClick={() => handleUpdateQuantity(item.id, -qty)} className="text-neutral-500 hover:text-red-400">
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleUpdateQuantity(item.id, -1)} className="p-1 rounded-full bg-white/5 border border-white/10 hover:bg-red-600/20 hover:border-red-500/40">
                      <Minus size={14} />
                    </button>
                    <span className="text-white text-sm font-bold w-6 text-center">{qty}</span>
                    <button onClick={() => handleUpdateQuantity(item.id, 1)} className="p-1 rounded-full bg-white/5 border border-white/10 hover:bg-emerald-600/20 hover:border-emerald-500/40">
                      <PlusCircle size={14} />
                    </button>
                  </div>
                  <p className="text-white font-semibold">₹{item.price * qty}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-3">
            <textarea
              value={orderNotes}
              onChange={(e) => setOrderNotes(e.target.value)}
              placeholder="Special instructions (extra chutney, less ice, etc.)"
              className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-red-500/40"
            />
            <div className="space-y-2 text-sm text-neutral-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (5%)</span>
                <span className="text-white">₹{taxes.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Service Fee</span>
                <span className="text-white">₹{serviceFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-white pt-2 border-t border-white/5">
                <span>Total</span>
                <span>₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={handlePlaceOrder}
              className="w-full bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!cartItems.length}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold flex items-center gap-2"><Star size={18} className="text-amber-400" /> Chef picks today</h3>
          <p className="text-xs text-neutral-500">Updated every 3 hours</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {highlightedItems.map((item) => (
            <div key={item.id} className="p-4 rounded-2xl bg-black/30 border border-white/5 flex items-center gap-4">
              <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
              <div>
                <p className="text-white font-semibold">{item.name}</p>
                <p className="text-xs text-neutral-500">{item.category} • ₹{item.price}</p>
                <p className="text-[11px] text-amber-400 flex items-center gap-1 mt-1">
                  <Star size={12} /> {item.rating} rated
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showPaymentModal && pendingOrder && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0f0f0f] w-full max-w-lg border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-5 border-b border-white/5 flex justify-between items-center">
                <div>
                  <p className="text-xs uppercase tracking-[0.5em] text-neutral-500">Secure Payment</p>
                  <h3 className="text-xl font-semibold text-white mt-1">Order {pendingOrder.id}</h3>
                </div>
                <button onClick={handleCancelPayment} className="text-neutral-500 hover:text-white">
                  <X size={20} />
                </button>
              </div>

              <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto custom-scrollbar">
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex justify-between items-center">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-neutral-500">Amount Payable</p>
                    <p className="text-2xl font-bold text-white">₹{pendingOrder.total.toFixed(2)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-widest text-neutral-500">Pickup ETA</p>
                    <p className="text-sm text-white">~12 mins</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Items</p>
                  <div className="space-y-2">
                    {pendingOrder.items.map(({ item, qty }) => (
                      <div key={item.id} className="flex justify-between text-sm text-neutral-300">
                        <span>{item.name} × {qty}</span>
                        <span>₹{(item.price * qty).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Payment Method</p>
                  <div className="grid grid-cols-2 gap-3">
                    {paymentMethods.map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setSelectedMethod(method.id)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          selectedMethod === method.id
                            ? 'border-red-500 bg-red-500/10 text-white shadow-lg'
                            : 'border-white/10 text-neutral-400 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {method.icon}
                          <span className="text-sm font-semibold">{method.title}</span>
                        </div>
                        <p className="text-[11px] text-neutral-500 mt-1">{method.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-neutral-500 mb-2 block">
                    {paymentInputLabel}
                  </label>
                  <input
                    type="text"
                    value={paymentReference}
                    onChange={(e) => setPaymentReference(e.target.value)}
                    placeholder={paymentPlaceholder}
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-red-500/40"
                  />
                  <p className="text-[11px] text-neutral-500 mt-1">{paymentInputHint}</p>
                  {paymentError && (
                    <p className="text-xs text-red-400 mt-1">{paymentError}</p>
                  )}
                </div>
              </div>

              <div className="p-5 border-t border-white/5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <button
                  onClick={handleCancelPayment}
                  className="w-full md:w-auto px-4 py-2 rounded-xl border border-white/10 text-sm text-neutral-400 hover:text-white hover:border-white/30 transition-colors"
                  disabled={isPaying}
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmPayment}
                  disabled={isPaying}
                  className={`w-full md:w-auto px-6 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 ${
                    isPaying ? 'bg-neutral-700 text-neutral-300' : 'bg-gradient-to-r from-red-600 to-orange-600 text-white'
                  }`}
                >
                  {isPaying ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Processing...
                    </>
                  ) : (
                    <>
                      Confirm & Pay ₹{pendingOrder.total.toFixed(2)}
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- COMPONENT: LOST & FOUND PANEL ---
function LostFoundPanel({ user }) {
  const [items, setItems] = useState(INITIAL_LOST_FOUND);
  const [filterType, setFilterType] = useState('ALL'); // ALL, LOST, FOUND
  const [isReporting, setIsReporting] = useState(false);
  const [newItem, setNewItem] = useState({ type: 'LOST', title: '', location: '', description: '', contact: '' });

  const filteredItems = items.filter(item => filterType === 'ALL' || item.type === filterType);

  const handleReportSubmit = (e) => {
    e.preventDefault();
    const itemToAdd = {
      id: Date.now(),
      ...newItem,
      date: 'Just now',
      image: 'https://images.unsplash.com/photo-1555529733-0e670560f7e1?auto=format&fit=crop&q=80&w=500', // Placeholder
      status: 'ACTIVE'
    };
    setItems([itemToAdd, ...items]);
    setIsReporting(false);
    setNewItem({ type: 'LOST', title: '', location: '', description: '', contact: '' });
  };

  return (
    <div className="relative h-full">
      {/* 1. Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
         <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
            {['ALL', 'LOST', 'FOUND'].map((type) => (
               <button
                 key={type}
                 onClick={() => setFilterType(type)}
                 className={`px-6 py-2 rounded-lg text-xs font-bold transition-all ${
                   filterType === type 
                   ? 'bg-red-600 text-white shadow-lg' 
                   : 'text-neutral-400 hover:text-white'
                 }`}
               >
                 {type}
               </button>
            ))}
         </div>
         <button 
           onClick={() => setIsReporting(true)}
           className="flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-neutral-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]"
         >
           <Plus size={18} /> Report Item
         </button>
      </div>

      {/* 2. Grid of Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
         <AnimatePresence>
           {filteredItems.map((item) => (
             <motion.div
               key={item.id}
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.9 }}
               layout
               className="bg-[#0f0f0f] border border-white/5 rounded-2xl overflow-hidden hover:border-white/20 transition-all group relative"
             >
                {/* Status Badge */}
                <div className="absolute top-3 right-3 z-10">
                   <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg ${
                     item.status === 'CLAIMED' ? 'bg-neutral-500 text-white' :
                     item.type === 'LOST' ? 'bg-red-600 text-white' : 'bg-emerald-500 text-white'
                   }`}>
                     {item.status === 'CLAIMED' ? 'Claimed' : item.type}
                   </span>
                </div>

                {/* Image */}
                <div className="h-48 overflow-hidden relative">
                   <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                   <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] to-transparent opacity-80" />
                </div>

                {/* Content */}
                <div className="p-5 relative -mt-12">
                   <h3 className="text-lg font-bold text-white mb-1 leading-tight">{item.title}</h3>
                   <div className="flex items-center gap-2 text-xs text-neutral-400 mb-4">
                      <Clock size={12} /> {item.date}
                   </div>

                   <div className="space-y-2 mb-4">
                      <div className="flex items-start gap-2 text-xs text-neutral-300">
                         <MapPin size={14} className="text-red-500 shrink-0" />
                         <span>{item.location}</span>
                      </div>
                      <p className="text-xs text-neutral-500 line-clamp-2">{item.description}</p>
                   </div>

                   {/* Action Button */}
                   {item.status === 'ACTIVE' && (
                     <button className={`w-full py-2 rounded-lg text-xs font-bold uppercase tracking-wider border transition-colors ${
                       item.type === 'LOST' 
                       ? 'border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white'
                       : 'border-emerald-500/30 text-emerald-500 hover:bg-emerald-500 hover:text-white'
                     }`}>
                       {item.type === 'LOST' ? 'I Found This' : 'Claim Item'}
                     </button>
                   )}
                   {item.status === 'CLAIMED' && (
                      <div className="w-full py-2 text-center text-xs text-neutral-600 font-bold border border-white/5 rounded-lg">
                         RESOLVED
                      </div>
                   )}
                </div>
             </motion.div>
           ))}
         </AnimatePresence>
      </div>

      {/* 3. REPORT ITEM MODAL */}
      <AnimatePresence>
        {isReporting && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
             <motion.div
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.9, opacity: 0 }}
               className="bg-[#121212] border border-white/10 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
             >
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                   <h3 className="text-xl font-bold text-white">Report Item</h3>
                   <button onClick={() => setIsReporting(false)} className="text-neutral-400 hover:text-white">
                      <X size={20} />
                   </button>
                </div>
                <form onSubmit={handleReportSubmit} className="p-6 space-y-4">
                   {/* Type Selector */}
                   <div className="flex gap-4 mb-4">
                      <label className={`flex-1 cursor-pointer p-3 rounded-xl border text-center transition-all ${newItem.type === 'LOST' ? 'border-red-500 bg-red-500/10 text-red-400' : 'border-white/10 bg-black/30 text-neutral-500'}`}>
                         <input type="radio" name="type" value="LOST" className="hidden" checked={newItem.type === 'LOST'} onChange={() => setNewItem({...newItem, type: 'LOST'})} />
                         <span className="font-bold">I LOST something</span>
                      </label>
                      <label className={`flex-1 cursor-pointer p-3 rounded-xl border text-center transition-all ${newItem.type === 'FOUND' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' : 'border-white/10 bg-black/30 text-neutral-500'}`}>
                         <input type="radio" name="type" value="FOUND" className="hidden" checked={newItem.type === 'FOUND'} onChange={() => setNewItem({...newItem, type: 'FOUND'})} />
                         <span className="font-bold">I FOUND something</span>
                      </label>
                   </div>

                   <div className="space-y-4">
                      <div>
                         <label className="text-xs text-neutral-400 uppercase font-bold mb-1 block">Item Name</label>
                         <input required type="text" placeholder="e.g. Black Dell Laptop Bag" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-500" value={newItem.title} onChange={(e) => setNewItem({...newItem, title: e.target.value})} />
                      </div>
                      <div>
                         <label className="text-xs text-neutral-400 uppercase font-bold mb-1 block">Location</label>
                         <input required type="text" placeholder="e.g. Canteen Table 4" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-500" value={newItem.location} onChange={(e) => setNewItem({...newItem, location: e.target.value})} />
                      </div>
                      <div>
                         <label className="text-xs text-neutral-400 uppercase font-bold mb-1 block">Description</label>
                         <textarea required placeholder="Describe color, brand, or any unique marks..." className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-500 h-24 resize-none" value={newItem.description} onChange={(e) => setNewItem({...newItem, description: e.target.value})} />
                      </div>
                      <div>
                         <label className="text-xs text-neutral-400 uppercase font-bold mb-1 block">Contact Info (Visible to others)</label>
                         <input required type="text" placeholder="Phone Number or Email" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-500" value={newItem.contact} onChange={(e) => setNewItem({...newItem, contact: e.target.value})} />
                      </div>
                   </div>

                   <button type="submit" className="w-full bg-white text-black font-bold py-3 rounded-xl mt-4 hover:bg-neutral-200 transition-colors">
                      Submit Report
                   </button>
                </form>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- COMPONENT: COMMUNITY PANEL (DISCORD STYLE) ---
function CommunityPanel({ user }) {
  const [activeChannelId, setActiveChannelId] = useState('c1');
  const [channels, setChannels] = useState(INITIAL_CHANNELS);
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputMessage, setInputMessage] = useState('');
  const [isCreatingGroup, setIsCreatingGroup] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const chatEndRef = useRef(null);

  // Scroll to bottom on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeChannelId]);

  const activeChannel = 
    channels.find(c => c.id === activeChannelId) || 
    groups.find(g => g.id === activeChannelId);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMessage = {
      id: Date.now(),
      sender: user.name,
      text: inputMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
      avatar: user.avatar
    };

    setMessages(prev => ({
      ...prev,
      [activeChannelId]: [...(prev[activeChannelId] || []), newMessage]
    }));
    setInputMessage('');
  };

  const handleCreateGroup = () => {
    if (!newGroupName.trim()) return;
    const newGroup = {
      id: `g${Date.now()}`,
      name: newGroupName,
      type: 'private',
      members: 1
    };
    setGroups([...groups, newGroup]);
    setNewGroupName('');
    setIsCreatingGroup(false);
    setActiveChannelId(newGroup.id);
  };

  return (
    <div className="flex h-[calc(100vh-140px)] bg-[#0f0f0f] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
      
      {/* 1. LEFT SIDEBAR: Channel List */}
      <div className="w-64 bg-[#0a0a0a] border-r border-white/5 flex flex-col">
        {/* Server Header */}
        <div className="p-4 border-b border-white/5 shadow-sm">
          <h3 className="font-bold text-white truncate">ABES Community</h3>
          <p className="text-[10px] text-green-500 flex items-center gap-1 mt-1">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> 452 Online
          </p>
        </div>

        {/* Scrollable List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-6 custom-scrollbar">
          
          {/* Public Channels */}
          <div>
             <h4 className="px-2 text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-2 flex justify-between items-center group">
               Text Channels
             </h4>
             <div className="space-y-0.5">
               {channels.map(channel => (
                 <button
                   key={channel.id}
                   onClick={() => setActiveChannelId(channel.id)}
                   className={`w-full flex items-center justify-between px-2 py-1.5 rounded transition-all group ${
                     activeChannelId === channel.id 
                     ? 'bg-white/10 text-white' 
                     : 'text-neutral-400 hover:bg-white/5 hover:text-neutral-200'
                   }`}
                 >
                   <div className="flex items-center gap-2 truncate">
                     <Hash size={16} className="text-neutral-500" />
                     <span className="text-sm font-medium truncate">{channel.name}</span>
                   </div>
                   {channel.unread > 0 && (
                     <span className="text-[10px] font-bold bg-red-600 text-white px-1.5 rounded-full">{channel.unread}</span>
                   )}
                 </button>
               ))}
             </div>
          </div>

          {/* Private Groups */}
          <div>
             <div className="px-2 mb-2 flex justify-between items-center group">
               <h4 className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Project Groups</h4>
               <button onClick={() => setIsCreatingGroup(true)} className="text-neutral-500 hover:text-white transition-colors">
                 <Plus size={12} />
               </button>
             </div>
             <div className="space-y-0.5">
               {groups.map(group => (
                 <button
                   key={group.id}
                   onClick={() => setActiveChannelId(group.id)}
                   className={`w-full flex items-center gap-2 px-2 py-1.5 rounded transition-all ${
                     activeChannelId === group.id 
                     ? 'bg-white/10 text-white' 
                     : 'text-neutral-400 hover:bg-white/5 hover:text-neutral-200'
                   }`}
                 >
                   <MessageSquare size={16} className="text-neutral-500" />
                   <span className="text-sm font-medium truncate">{group.name}</span>
                 </button>
               ))}
             </div>
          </div>
        </div>

        {/* User Mini Profile */}
        <div className="p-3 bg-[#050505] border-t border-white/5 flex items-center gap-3">
          <div className="relative">
             <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center text-xs font-bold">
               {user.name.charAt(0)}
             </div>
             <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-black rounded-full"></div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-white truncate">{user.name}</div>
            <div className="text-[10px] text-neutral-500 truncate">#{user.admissionNumber}</div>
          </div>
        </div>
      </div>

      {/* 2. RIGHT SIDE: Chat Area */}
      <div className="flex-1 flex flex-col bg-[#0f0f0f]">
        
        {/* Chat Header */}
        <div className="h-14 px-4 border-b border-white/5 flex items-center justify-between shadow-sm bg-white/[0.02]">
           <div className="flex items-center gap-3">
              {activeChannel?.type === 'public' ? <Hash size={20} className="text-neutral-400" /> : <MessageSquare size={20} className="text-neutral-400" />}
              <div>
                <h3 className="font-bold text-white text-sm">{activeChannel?.name}</h3>
                <p className="text-[10px] text-neutral-500">{activeChannel?.type === 'public' ? 'Official College Channel' : `${activeChannel?.members || 1} members`}</p>
              </div>
           </div>
           <div className="flex items-center gap-4 text-neutral-400">
              <Phone size={18} className="hover:text-white cursor-pointer transition-colors" />
              <Video size={18} className="hover:text-white cursor-pointer transition-colors" />
              <div className="w-[1px] h-4 bg-white/10"></div>
              <Users size={18} className="hover:text-white cursor-pointer transition-colors" />
              <div className="relative">
                 <input type="text" placeholder="Search" className="bg-black/50 border-none rounded text-xs px-2 py-1 w-24 focus:w-40 transition-all text-white placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-red-500/50" />
                 <Search size={12} className="absolute right-2 top-1.5 text-neutral-500" />
              </div>
           </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed">
           {!messages[activeChannelId] || messages[activeChannelId].length === 0 ? (
             <div className="h-full flex flex-col items-center justify-center text-neutral-600 opacity-50">
               <Hash size={48} className="mb-2" />
               <p>Welcome to #{activeChannel?.name}</p>
               <p className="text-xs">This is the start of the conversation.</p>
             </div>
           ) : (
             messages[activeChannelId].map((msg, idx) => {
               const isSequence = idx > 0 && messages[activeChannelId][idx-1].sender === msg.sender;
               return (
                 <motion.div 
                   key={msg.id}
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   className={`flex gap-3 group ${isSequence ? 'mt-1' : 'mt-4'}`}
                 >
                   {!isSequence ? (
                     msg.isMe ? (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-orange-600 flex-shrink-0 flex items-center justify-center text-xs font-bold text-white">
                          {user.name.charAt(0)}
                        </div>
                     ) : (
                       typeof msg.avatar === 'string' && msg.avatar.startsWith('http') ? 
                        <img src={msg.avatar} className="w-8 h-8 rounded-full object-cover flex-shrink-0" alt="" /> :
                        <div className="w-8 h-8 rounded-full bg-neutral-700 flex-shrink-0 flex items-center justify-center text-xs text-white">
                           {msg.sender.charAt(0)}
                        </div>
                     )
                   ) : <div className="w-8 flex-shrink-0"></div>}
                   
                   <div className="flex-1 min-w-0">
                      {!isSequence && (
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className={`text-sm font-medium hover:underline cursor-pointer ${msg.isMe ? 'text-red-400' : 'text-white'}`}>
                            {msg.sender}
                          </span>
                          <span className="text-[10px] text-neutral-500">{msg.time}</span>
                        </div>
                      )}
                      <p className={`text-sm text-neutral-300 leading-relaxed whitespace-pre-wrap break-words ${isSequence ? '' : ''}`}>
                        {msg.text}
                      </p>
                   </div>
                 </motion.div>
               );
             })
           )}
           <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-[#0a0a0a]">
           <form onSubmit={handleSendMessage} className="bg-[#1a1a1a] rounded-xl flex items-center gap-2 px-4 py-2 border border-white/5 focus-within:border-red-500/50 transition-colors shadow-lg">
              <button type="button" className="p-1.5 rounded-full bg-neutral-800 text-neutral-400 hover:text-white transition-colors">
                <Plus size={16} />
              </button>
              <input 
                type="text" 
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={`Message #${activeChannel?.name}`} 
                className="flex-1 bg-transparent border-none focus:outline-none text-neutral-200 text-sm py-2 placeholder-neutral-600"
              />
              <div className="flex items-center gap-2 text-neutral-400">
                 <button type="button" className="hover:text-white transition-colors"><ImageIcon size={18} /></button>
                 <button type="button" className="hover:text-white transition-colors"><Smile size={18} /></button>
                 {inputMessage.trim() && (
                    <button type="submit" className="text-red-500 hover:text-red-400 transition-colors ml-2">
                      <Send size={18} />
                    </button>
                 )}
              </div>
           </form>
        </div>
      </div>

      {/* CREATE GROUP MODAL */}
      <AnimatePresence>
        {isCreatingGroup && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
             <motion.div 
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.9, opacity: 0 }}
               className="bg-[#121212] border border-white/10 p-6 rounded-2xl w-full max-w-sm shadow-2xl"
             >
                <div className="flex justify-between items-center mb-6">
                   <h3 className="text-lg font-bold text-white">Create Project Group</h3>
                   <button onClick={() => setIsCreatingGroup(false)} className="text-neutral-400 hover:text-white">
                      <X size={20} />
                   </button>
                </div>
                <div className="space-y-4">
                   <div>
                      <label className="text-xs text-neutral-400 uppercase font-bold mb-2 block">Group Name</label>
                      <input 
                        type="text" 
                        value={newGroupName}
                        onChange={(e) => setNewGroupName(e.target.value)}
                        placeholder="e.g. Hackathon Team A" 
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
                        autoFocus
                      />
                   </div>
                   <p className="text-xs text-neutral-500">By creating a group, you will automatically be the admin. You can invite members later.</p>
                   <button 
                     onClick={handleCreateGroup}
                     className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-lg transition-colors"
                   >
                     Create Channel
                   </button>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- COMPONENT: NOTICE BOARD PANEL ---
function NoticeBoardPanel() {
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNotice, setSelectedNotice] = useState(null);

  const categories = ['All', 'Exams', 'Events', 'Results', 'Circulars'];

  const filteredNotices = EXTENDED_NOTICES.filter(notice => {
    const matchesCategory = filter === 'All' || notice.category === filter;
    const matchesSearch = notice.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex gap-6 h-[calc(100vh-140px)]">
      {/* LEFT: Notice List */}
      <div className={`flex-1 flex flex-col bg-[#0f0f0f] border border-white/5 rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 ${selectedNotice ? 'hidden md:flex md:w-1/2' : 'w-full'}`}>
        
        {/* Toolbar */}
        <div className="p-6 border-b border-white/5 bg-white/5 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
              <input 
                type="text" 
                placeholder="Search notices..." 
                className="w-full bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-red-500/50 transition-colors"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
               {categories.map(cat => (
                 <button 
                   key={cat}
                   onClick={() => setFilter(cat)}
                   className={`px-4 py-1.5 text-xs rounded-full border transition-all whitespace-nowrap ${
                     filter === cat 
                     ? 'bg-red-600 border-red-500 text-white shadow-[0_0_10px_rgba(220,38,38,0.3)]' 
                     : 'bg-transparent border-white/10 text-neutral-400 hover:bg-white/5'
                   }`}
                 >
                   {cat}
                 </button>
               ))}
            </div>
          </div>
          <div className="flex justify-between items-center text-xs text-neutral-500 px-1">
             <span>Showing {filteredNotices.length} notices</span>
             <span className="flex items-center gap-1"><Filter size={12} /> Sort by: Newest</span>
          </div>
        </div>

        {/* Scrollable List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
           {filteredNotices.map((notice) => (
             <motion.div 
               key={notice.id}
               layoutId={`notice-${notice.id}`}
               onClick={() => setSelectedNotice(notice)}
               className={`p-4 rounded-xl border cursor-pointer transition-all hover:translate-x-1 group ${
                 selectedNotice?.id === notice.id 
                 ? 'bg-red-900/10 border-red-500/50' 
                 : 'bg-black/20 border-white/5 hover:bg-white/5 hover:border-white/10'
               }`}
             >
               <div className="flex justify-between items-start mb-2">
                  <div className="flex gap-2 items-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      notice.category === 'Exams' ? 'bg-purple-500/20 text-purple-400' :
                      notice.category === 'Events' ? 'bg-orange-500/20 text-orange-400' :
                      notice.category === 'Results' ? 'bg-emerald-500/20 text-emerald-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {notice.category}
                    </span>
                    {notice.isNew && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>}
                  </div>
                  <span className="text-[10px] text-neutral-500">{notice.date}</span>
               </div>
               <h4 className={`text-sm font-medium mb-1 transition-colors ${selectedNotice?.id === notice.id ? 'text-red-400' : 'text-neutral-200 group-hover:text-white'}`}>
                 {notice.title}
               </h4>
               <div className="flex items-center gap-4 mt-3">
                 <div className="flex items-center gap-1.5 text-[10px] text-neutral-500">
                    <User size={10} /> {notice.author}
                 </div>
                 {notice.hasAttachment && (
                   <div className="flex items-center gap-1.5 text-[10px] text-neutral-500">
                      <Paperclip size={10} /> Attachment
                   </div>
                 )}
               </div>
             </motion.div>
           ))}
        </div>
      </div>

      {/* RIGHT: Reading Pane (Details) */}
      <AnimatePresence>
        {selectedNotice && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex-1 bg-[#0f0f0f] border border-white/5 rounded-2xl overflow-hidden shadow-2xl relative flex flex-col"
          >
             {/* Header */}
             <div className="p-6 border-b border-white/5 bg-gradient-to-r from-red-900/10 to-transparent">
                <div className="flex justify-between items-start">
                   <div className="flex gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full border border-white/10 bg-black/30 text-xs text-neutral-300">
                        {selectedNotice.category}
                      </span>
                   </div>
                   <button 
                     onClick={() => setSelectedNotice(null)}
                     className="p-2 hover:bg-white/10 rounded-full transition-colors"
                   >
                     <X size={20} className="text-neutral-400" />
                   </button>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">{selectedNotice.title}</h2>
                <div className="flex items-center gap-4 text-xs text-neutral-400">
                   <span className="flex items-center gap-1"><Calendar size={12} /> {selectedNotice.date}</span>
                   <span className="flex items-center gap-1"><User size={12} /> Posted by: <span className="text-white">{selectedNotice.author}</span></span>
                </div>
             </div>

             {/* Content */}
             <div className="p-8 flex-1 overflow-y-auto">
                <p className="text-neutral-300 leading-relaxed text-sm whitespace-pre-line">
                   {selectedNotice.content}
                </p>
                <div className="mt-8 pt-8 border-t border-white/5">
                   <p className="text-neutral-500 text-xs uppercase tracking-widest mb-4">Attachments</p>
                   {selectedNotice.hasAttachment ? (
                     <div className="flex items-center gap-3 p-4 bg-black/30 border border-white/10 rounded-xl hover:border-red-500/30 transition-colors group cursor-pointer">
                        <div className="w-10 h-10 bg-red-900/20 rounded-lg flex items-center justify-center text-red-500">
                           <FileText size={20} />
                        </div>
                        <div className="flex-1">
                           <p className="text-sm font-medium text-neutral-200 group-hover:text-red-400 transition-colors">Official_Document.pdf</p>
                           <p className="text-xs text-neutral-600">2.4 MB • PDF</p>
                        </div>
                        <button className="p-2 hover:bg-white/10 rounded-full text-neutral-400 hover:text-white transition-colors">
                           <Download size={18} />
                        </button>
                     </div>
                   ) : (
                     <p className="text-xs text-neutral-600 italic">No attachments for this notice.</p>
                   )}
                </div>
             </div>
             
             {/* Footer */}
             <div className="p-4 border-t border-white/5 bg-black/20 flex justify-between items-center text-[10px] text-neutral-600">
                <span>Ref ID: NOT-{selectedNotice.id}2025</span>
                <span>Visible to: All Students</span>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty State when no notice selected */}
      {!selectedNotice && (
        <div className="hidden md:flex flex-1 flex-col items-center justify-center text-neutral-600 border border-dashed border-white/10 rounded-2xl bg-black/20">
           <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <FileText size={32} className="opacity-50" />
           </div>
           <p className="text-sm">Select a notice from the list to view details</p>
        </div>
      )}
    </div>
  );
}

// --- COMPONENT: ATTENDANCE PANEL (Default View) ---
function AttendancePanel({ user }) {
  const isLowAttendance = user.attendance.percentage < 75;

  return (
    <div className="space-y-6">
      
      {/* 1. Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard 
          label="Total Lectures" 
          value={user.attendance.total} 
          icon={<FileText size={18} />} 
          color="text-blue-400"
          bg="bg-blue-500/10" 
        />
        <StatCard 
          label="Present" 
          value={user.attendance.present} 
          icon={<TrendingUp size={18} />} 
          color="text-emerald-400"
          bg="bg-emerald-500/10" 
        />
        <StatCard 
          label="Absent" 
          value={user.attendance.absent} 
          icon={<AlertTriangle size={18} />} 
          color="text-red-400"
          bg="bg-red-500/10" 
        />
        <div className={`p-6 rounded-2xl border flex flex-col justify-between ${isLowAttendance ? 'bg-red-900/20 border-red-500/30' : 'bg-emerald-900/20 border-emerald-500/30'}`}>
           <div className="flex justify-between items-start">
              <span className="text-xs uppercase tracking-wider text-neutral-400">Current Rate</span>
              <span className={`px-2 py-1 rounded text-[10px] font-bold ${isLowAttendance ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'}`}>
                {isLowAttendance ? 'CRITICAL' : 'GOOD'}
              </span>
           </div>
           <div className="mt-4">
              <span className={`text-4xl font-bold ${isLowAttendance ? 'text-red-500' : 'text-emerald-500'}`}>
                {user.attendance.percentage}%
              </span>
              {isLowAttendance && (
                <p className="text-[10px] text-red-300 mt-1 flex items-center gap-1">
                  <AlertTriangle size={10} /> Low attendance warning sent to dashboard.
                </p>
              )}
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* 2. Main Chart / History Area */}
        <div className="lg:col-span-2 bg-[#0f0f0f] border border-white/5 rounded-2xl p-6 shadow-xl">
           <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-white">Recent Activity</h3>
              <button className="text-xs text-neutral-500 hover:text-white transition-colors">View Full Log</button>
           </div>
           <div className="space-y-4">
              {user.attendance.history.map((record, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                   <div className="flex items-center gap-4">
                      <div className={`w-2 h-12 rounded-full ${record.status === 'Present' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                      <div>
                        <p className="text-sm font-medium text-white">{record.subject}</p>
                        <p className="text-xs text-neutral-500">{record.date}</p>
                      </div>
                   </div>
                   <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                     record.status === 'Present' 
                       ? 'bg-emerald-500/20 text-emerald-400' 
                       : 'bg-red-500/20 text-red-400'
                   }`}>
                     {record.status}
                   </span>
                </div>
              ))}
           </div>
        </div>

        {/* 3. Notices & Quick Links */}
        <div className="space-y-6">
           <div className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                 <Bell size={100} className="text-white" />
              </div>
              <h3 className="font-semibold text-white mb-4 relative z-10">Latest Notices</h3>
              <div className="space-y-3 relative z-10">
                 {EXTENDED_NOTICES.slice(0, 3).map((notice) => (
                   <div key={notice.id} className="p-3 rounded-lg bg-black/40 border border-white/5 hover:border-white/20 transition-all cursor-pointer group">
                      <div className="flex justify-between mb-1">
                         <span className="text-[10px] uppercase tracking-wider text-blue-400">{notice.category}</span>
                         <span className="text-[10px] text-neutral-600">{notice.date}</span>
                      </div>
                      <p className="text-sm text-neutral-300 group-hover:text-white transition-colors line-clamp-1">{notice.title}</p>
                   </div>
                 ))}
              </div>
              <button className="w-full mt-4 py-2 text-xs text-center border border-white/10 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors">
                View All Announcements
              </button>
           </div>

           <div className="bg-gradient-to-br from-red-900/40 to-black border border-red-500/20 rounded-2xl p-6 text-center">
              <h4 className="text-red-400 font-bold mb-2">Upcoming Exam</h4>
              <p className="text-2xl text-white font-light">Data Structures</p>
              <p className="text-sm text-neutral-500 mt-1">Monday, 10:00 AM</p>
              <div className="mt-4 flex justify-center">
                 <div className="bg-black/50 px-4 py-2 rounded-lg border border-white/10 text-xs font-mono">
                    Hall: NB-204
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, color, bg }) {
  return (
    <div className="bg-[#0f0f0f] border border-white/5 p-6 rounded-2xl flex items-start justify-between hover:border-white/10 transition-colors shadow-lg">
       <div>
          <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">{label}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
       </div>
       <div className={`p-3 rounded-xl ${bg} ${color}`}>
          {icon}
       </div>
    </div>
  );
}