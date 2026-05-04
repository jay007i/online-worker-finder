import { Worker, Inquiry, Review } from '../types';

export const SKILLS = [
  'Electrician', 'Plumber', 'Carpenter', 'Painter', 'Cleaner',
  'Tutor', 'Gardener', 'Mechanic', 'Welder', 'Mason',
  'AC Technician', 'Pest Control', 'Interior Designer', 'Roofer', 'Locksmith'
];

export const LOCATIONS = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
  'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Surat', 'Nagpur', 'Indore', 'Thane', 'Bhopal'
];

const avatarColors = [
  'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-red-500',
  'bg-yellow-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500',
  'bg-orange-500', 'bg-cyan-500'
];

export const workers: Worker[] = [
  {
    id: 'w1', name: 'Rajesh Kumar', email: 'rajesh@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43210', location: 'Mumbai',
    avatar: avatarColors[0], joinedDate: '2024-01-15',
    skills: ['Electrician', 'AC Technician'], bio: 'Certified electrician with 12 years of experience in residential and commercial electrical work. Specialized in wiring, panel upgrades, and smart home installations.',
    hourlyRate: 500, rating: 4.8, reviewCount: 47, available: true, experience: 12,
    completedJobs: 234, portfolio: []
  },
  {
    id: 'w2', name: 'Suresh Patel', email: 'suresh@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43211', location: 'Delhi',
    avatar: avatarColors[1], joinedDate: '2024-02-20',
    skills: ['Plumber'], bio: 'Expert plumber specializing in pipe fitting, drain cleaning, water heater installation, and bathroom renovation. Available for emergency calls 24/7.',
    hourlyRate: 450, rating: 4.6, reviewCount: 38, available: true, experience: 8,
    completedJobs: 189, portfolio: []
  },
  {
    id: 'w3', name: 'Amit Sharma', email: 'amit@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43212', location: 'Bangalore',
    avatar: avatarColors[2], joinedDate: '2024-03-10',
    skills: ['Carpenter', 'Interior Designer'], bio: 'Skilled carpenter and interior designer with expertise in custom furniture, kitchen cabinets, wooden flooring, and complete home interiors.',
    hourlyRate: 600, rating: 4.9, reviewCount: 52, available: true, experience: 15,
    completedJobs: 312, portfolio: []
  },
  {
    id: 'w4', name: 'Priya Singh', email: 'priya@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43213', location: 'Hyderabad',
    avatar: avatarColors[3], joinedDate: '2024-01-25',
    skills: ['Tutor'], bio: 'Experienced tutor specializing in Mathematics, Physics, and Chemistry for classes 8-12. Also provides coaching for competitive exams like JEE and NEET.',
    hourlyRate: 400, rating: 4.7, reviewCount: 63, available: true, experience: 10,
    completedJobs: 456, portfolio: []
  },
  {
    id: 'w5', name: 'Vikram Reddy', email: 'vikram@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43214', location: 'Chennai',
    avatar: avatarColors[4], joinedDate: '2024-04-05',
    skills: ['Painter'], bio: 'Professional painter with expertise in interior and exterior painting, texture painting, waterproofing, and decorative finishes. Uses premium quality paints only.',
    hourlyRate: 350, rating: 4.5, reviewCount: 29, available: false, experience: 7,
    completedJobs: 145, portfolio: []
  },
  {
    id: 'w6', name: 'Meena Devi', email: 'meena@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43215', location: 'Pune',
    avatar: avatarColors[5], joinedDate: '2024-02-14',
    skills: ['Cleaner', 'Pest Control'], bio: 'Professional cleaning service provider offering deep cleaning, move-in/out cleaning, office cleaning, and pest control services. Eco-friendly products used.',
    hourlyRate: 300, rating: 4.4, reviewCount: 41, available: true, experience: 5,
    completedJobs: 278, portfolio: []
  },
  {
    id: 'w7', name: 'Rahul Verma', email: 'rahul@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43216', location: 'Mumbai',
    avatar: avatarColors[6], joinedDate: '2024-03-22',
    skills: ['Mechanic'], bio: 'Automobile mechanic with expertise in car and bike repair, engine overhaul, brake service, and general maintenance. Mobile service available at your doorstep.',
    hourlyRate: 550, rating: 4.3, reviewCount: 22, available: true, experience: 9,
    completedJobs: 167, portfolio: []
  },
  {
    id: 'w8', name: 'Kiran Joshi', email: 'kiran@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43217', location: 'Delhi',
    avatar: avatarColors[7], joinedDate: '2024-05-01',
    skills: ['Gardener'], bio: 'Professional gardener and landscaper offering garden maintenance, lawn care, tree trimming, landscape design, and seasonal planting services.',
    hourlyRate: 350, rating: 4.6, reviewCount: 18, available: true, experience: 6,
    completedJobs: 98, portfolio: []
  },
  {
    id: 'w9', name: 'Sunil Yadav', email: 'sunil@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43218', location: 'Kolkata',
    avatar: avatarColors[8], joinedDate: '2024-01-08',
    skills: ['Welder', 'Mason'], bio: 'Experienced welder and mason with skills in structural welding, gate fabrication, grill work, brick laying, and concrete construction.',
    hourlyRate: 500, rating: 4.2, reviewCount: 15, available: true, experience: 11,
    completedJobs: 123, portfolio: []
  },
  {
    id: 'w10', name: 'Anita Gupta', email: 'anita@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43219', location: 'Ahmedabad',
    avatar: avatarColors[9], joinedDate: '2024-04-18',
    skills: ['Tutor', 'Cleaner'], bio: 'Versatile professional offering tutoring services for primary school children and professional home cleaning. Flexible scheduling available.',
    hourlyRate: 300, rating: 4.5, reviewCount: 34, available: true, experience: 4,
    completedJobs: 156, portfolio: []
  },
  {
    id: 'w11', name: 'Deepak Mishra', email: 'deepak@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43220', location: 'Jaipur',
    avatar: avatarColors[0], joinedDate: '2024-06-10',
    skills: ['Electrician', 'Plumber'], bio: 'Multi-skilled technician proficient in both electrical and plumbing work. Ideal for home maintenance and renovation projects. Quick response guaranteed.',
    hourlyRate: 450, rating: 4.7, reviewCount: 27, available: true, experience: 8,
    completedJobs: 198, portfolio: []
  },
  {
    id: 'w12', name: 'Ravi Nair', email: 'ravi@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43221', location: 'Bangalore',
    avatar: avatarColors[2], joinedDate: '2024-05-25',
    skills: ['AC Technician', 'Roofer'], bio: 'Specialized in AC installation, repair, and maintenance. Also experienced in roof repair, waterproofing, and terrace gardening setup.',
    hourlyRate: 550, rating: 4.4, reviewCount: 19, available: false, experience: 6,
    completedJobs: 87, portfolio: []
  },
  {
    id: 'w13', name: 'Pooja Thakur', email: 'pooja@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43222', location: 'Lucknow',
    avatar: avatarColors[3], joinedDate: '2024-07-01',
    skills: ['Interior Designer', 'Painter'], bio: 'Creative interior designer and painter with a flair for modern and traditional designs. Offers color consultation, space planning, and custom wall art.',
    hourlyRate: 650, rating: 4.8, reviewCount: 31, available: true, experience: 9,
    completedJobs: 134, portfolio: []
  },
  {
    id: 'w14', name: 'Manoj Tiwari', email: 'manoj@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43223', location: 'Surat',
    avatar: avatarColors[4], joinedDate: '2024-03-15',
    skills: ['Locksmith', 'Carpenter'], bio: 'Expert locksmith providing emergency lockout services, lock installation, key duplication, and security system setup. Also skilled in basic carpentry.',
    hourlyRate: 400, rating: 4.3, reviewCount: 12, available: true, experience: 7,
    completedJobs: 76, portfolio: []
  },
  {
    id: 'w15', name: 'Neha Agarwal', email: 'neha@email.com', password: 'pass123',
    role: 'worker', phone: '+91 98765 43224', location: 'Nagpur',
    avatar: avatarColors[5], joinedDate: '2024-08-12',
    skills: ['Tutor'], bio: 'Dedicated tutor for English language, spoken English, and personality development. Also offers IELTS and TOEFL coaching. Online and offline sessions available.',
    hourlyRate: 500, rating: 4.9, reviewCount: 56, available: true, experience: 12,
    completedJobs: 389, portfolio: []
  },
];

export const initialInquiries: Inquiry[] = [
  { id: 'i1', customerId: 'c1', customerName: 'Arun Mehta', workerId: 'w1', workerName: 'Rajesh Kumar', message: 'Need urgent electrical repair for main switch board. Power fluctuation issue.', status: 'completed', date: '2025-01-10', skill: 'Electrician' },
  { id: 'i2', customerId: 'c2', customerName: 'Sita Rao', workerId: 'w3', workerName: 'Amit Sharma', message: 'Looking for custom bookshelf design for my study room. Approximately 6ft x 4ft.', status: 'accepted', date: '2025-01-15', skill: 'Carpenter' },
  { id: 'i3', customerId: 'c1', customerName: 'Arun Mehta', workerId: 'w4', workerName: 'Priya Singh', message: 'Need a math tutor for my son in class 10. Board exam preparation.', status: 'pending', date: '2025-01-20', skill: 'Tutor' },
  { id: 'i4', customerId: 'c3', customerName: 'Kavita Das', workerId: 'w6', workerName: 'Meena Devi', message: 'Deep cleaning required for 3BHK flat before housewarming ceremony.', status: 'pending', date: '2025-01-22', skill: 'Cleaner' },
  { id: 'i5', customerId: 'c2', customerName: 'Sita Rao', workerId: 'w2', workerName: 'Suresh Patel', message: 'Kitchen sink drainage issue. Water is backing up and there is a bad smell.', status: 'completed', date: '2025-01-08', skill: 'Plumber' },
];

export const initialReviews: Review[] = [
  { id: 'r1', customerId: 'c1', customerName: 'Arun Mehta', workerId: 'w1', rating: 5, comment: 'Excellent work! Rajesh fixed our electrical issue within an hour. Very professional and knowledgeable. Highly recommended!', date: '2025-01-11' },
  { id: 'r2', customerId: 'c2', customerName: 'Sita Rao', workerId: 'w2', rating: 4, comment: 'Good service. Suresh arrived on time and fixed the drainage problem efficiently. Slightly expensive but worth it.', date: '2025-01-09' },
  { id: 'r3', customerId: 'c4', customerName: 'Rohan Bhat', workerId: 'w3', rating: 5, comment: 'Amit designed and built a beautiful wardrobe for us. The quality of work is outstanding. Will definitely hire again!', date: '2025-01-05' },
  { id: 'r4', customerId: 'c5', customerName: 'Lakshmi Iyer', workerId: 'w4', rating: 5, comment: 'Priya ma\'am is an amazing tutor. My daughter\'s math scores improved significantly. Very patient and dedicated.', date: '2025-01-18' },
  { id: 'r5', customerId: 'c3', customerName: 'Kavita Das', workerId: 'w5', rating: 4, comment: 'Vikram did a great job painting our living room. The texture work is beautiful. Clean and tidy work.', date: '2025-01-12' },
  { id: 'r6', customerId: 'c6', customerName: 'Vijay Menon', workerId: 'w6', rating: 4, comment: 'Thorough cleaning service. Meena and her team did an excellent job with our office space.', date: '2025-01-14' },
  { id: 'r7', customerId: 'c7', customerName: 'Anjali Patil', workerId: 'w1', rating: 5, comment: 'Very reliable and honest electrician. Installed smart switches throughout our home perfectly.', date: '2025-01-20' },
  { id: 'r8', customerId: 'c8', customerName: 'Karthik S', workerId: 'w3', rating: 5, comment: 'Best carpenter in Bangalore! Amit transformed our kitchen with modular cabinets. Top quality!', date: '2025-01-22' },
  { id: 'r9', customerId: 'c9', customerName: 'Divya R', workerId: 'w15', rating: 5, comment: 'Neha ma\'am helped me score 8.0 in IELTS. Her teaching methods are very effective.', date: '2025-01-25' },
  { id: 'r10', customerId: 'c10', customerName: 'Sanjay G', workerId: 'w11', rating: 4, comment: 'Deepak handled both electrical and plumbing work for our bathroom renovation. Very versatile!', date: '2025-01-28' },
];

export const skillIcons: Record<string, string> = {
  'Electrician': '⚡', 'Plumber': '🔧', 'Carpenter': '🪚', 'Painter': '🎨',
  'Cleaner': '🧹', 'Tutor': '📚', 'Gardener': '🌿', 'Mechanic': '🔩',
  'Welder': '🔥', 'Mason': '🧱', 'AC Technician': '❄️', 'Pest Control': '🛡️',
  'Interior Designer': '🏠', 'Roofer': '🏗️', 'Locksmith': '🔑'
};

export const skillColors: Record<string, string> = {
  'Electrician': 'from-yellow-400 to-orange-500', 'Plumber': 'from-blue-400 to-blue-600',
  'Carpenter': 'from-amber-600 to-amber-800', 'Painter': 'from-pink-400 to-purple-500',
  'Cleaner': 'from-green-400 to-teal-500', 'Tutor': 'from-indigo-400 to-indigo-600',
  'Gardener': 'from-green-500 to-emerald-600', 'Mechanic': 'from-gray-500 to-gray-700',
  'Welder': 'from-red-500 to-orange-600', 'Mason': 'from-stone-500 to-stone-700',
  'AC Technician': 'from-cyan-400 to-blue-500', 'Pest Control': 'from-lime-500 to-green-600',
  'Interior Designer': 'from-violet-400 to-purple-600', 'Roofer': 'from-slate-500 to-slate-700',
  'Locksmith': 'from-zinc-500 to-zinc-700'
};
