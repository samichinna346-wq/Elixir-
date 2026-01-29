
import { Event, EventCategory, Speaker, ScheduleItem, Sponsor } from './types';

export const SYMPOSIUM_DATE = "2026-02-20T09:00:00";
export const VENUE_LOCATION = "Department of Electrical and Electronics Engineering, Government College of Engineering, Erode – 638316";

export const EVENTS: Event[] = [
  // TECHNICAL EVENTS
  {
    id: "tech-project-display",
    title: "PROJECT DISPLAY",
    description: "The ultimate stage for innovators. Showcase your working prototypes and engineering solutions to a panel of industrial experts.",
    category: EventCategory.TECHNICAL,
    rules: ["Working model compulsory", "Power supply & basic tools provided", "Max 3 members per team", "Judged on innovation & utility"],
    timing: "10:00 AM - 01:00 PM",
    prize: "₹4000 + Certificate",
    fee: 300,
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
    maxMembers: 3,
    coordinators: [{ name: "Arun Kumar", phone: "9876543211" }, { name: "Srinivasan" }]
  },
  {
    id: "tech-paper-xpose",
    title: "PAPERXPOSE",
    description: "Present your research papers and technical findings. A platform for academic excellence and engineering insights.",
    category: EventCategory.TECHNICAL,
    rules: ["Abstract submission required", "Presentation: 8 mins", "Q&A: 2 mins", "Max 3 members"],
    timing: "10:00 AM - 12:30 PM",
    prize: "₹3000 + Certificate",
    fee: 300,
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
    maxMembers: 3,
    coordinators: [{ name: "Priyanka R", phone: "9876543212" }]
  },
  {
    id: "tech-analog-edge",
    title: "ANALOG EDGE",
    description: "Master the realm of analog circuits. Solve complex design challenges and prove your mastery over the fundamental building blocks of electronics.",
    category: EventCategory.TECHNICAL,
    rules: ["Circuit debugging rounds", "Design from scratch", "Fastest accurate design wins", "Max 2 members"],
    timing: "11:30 AM - 01:00 PM",
    prize: "₹2500 + Certificate",
    fee: 300,
    image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&q=80&w=800",
    maxMembers: 2,
    coordinators: [{ name: "Vijay S", phone: "9876543213" }]
  },
  {
    id: "tech-tech-hunt",
    title: "TECH HUNT",
    description: "A high-stakes technical treasure hunt. Navigate the department solving riddles that test your technical breadth and speed.",
    category: EventCategory.TECHNICAL,
    rules: ["Teams of 2-3 members", "Multiple rounds", "Mobile usage restricted", "Time-based elimination"],
    timing: "02:00 PM - 03:30 PM",
    prize: "₹2000 + Certificate",
    fee: 300,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    maxMembers: 3,
    coordinators: [{ name: "Karthik Raja" }, { name: "Divya M" }]
  },
  {
    id: "tech-embedded-mind",
    title: "EMBEDDED MIND",
    description: "Dive deep into the world of microcontrollers. Code your way through hardware interfacing challenges and logic puzzles.",
    category: EventCategory.TECHNICAL,
    rules: ["Coding on Arduino/ESP32", "Interfacing task provided", "Efficiency & logic scoring", "Max 2 members"],
    timing: "10:30 AM - 12:00 PM",
    prize: "₹2500 + Certificate",
    fee: 300,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    maxMembers: 2,
    coordinators: [{ name: "Rahul Krishna" }]
  },
  {
    id: "tech-reverse-coding",
    title: "REVERSE CODING",
    description: "Analyze the output and trace the logic back to the source. The ultimate challenge for algorithmic thinkers and logic masters.",
    category: EventCategory.TECHNICAL,
    rules: ["Input-output analysis", "Language: C/C++/Python", "Solo Participation", "Speed is key"],
    timing: "02:30 PM - 04:00 PM",
    prize: "₹1500 + Certificate",
    fee: 300,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    maxMembers: 1,
    coordinators: [{ name: "Suresh P" }]
  },
  
  // NON-TECHNICAL EVENTS
  {
    id: "nontech-guess-gadgets",
    title: "GUESS THE GADGETS",
    description: "Identify the mystery gadgets and niche electronic components from zoomed-in or partial images. A test of your tech-savviness.",
    category: EventCategory.NON_TECHNICAL,
    rules: ["Solo participation", "Multiple visual rounds", "Buzzer rounds included", "No mobile phones"],
    timing: "10:00 AM - 11:30 AM",
    prize: "₹1000 + Certificate",
    fee: 300,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
    maxMembers: 1,
    coordinators: [{ name: "Anitha V" }]
  },
  {
    id: "nontech-mystery-box",
    title: "MYSTERY BOX",
    description: "Unravel the secrets hidden within. Solve a multi-layered sequence of physical and logical enigmas contained in a high-tech puzzle box.",
    category: EventCategory.NON_TECHNICAL,
    rules: ["Team of 2 members", "Time limit: 20 mins", "Serial unlocking mechanism", "No external tools allowed"],
    timing: "11:00 AM - 01:00 PM",
    prize: "Surprise Gifts + Certificate",
    fee: 300,
    image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&q=80&w=800",
    maxMembers: 2,
    coordinators: [{ name: "Manikandan S", phone: "9876543214" }, { name: "Abirami P" }]
  },
  {
    id: "nontech-memory-matrix",
    title: "MEMORY MATRIX",
    description: "How sharp is your focus? Memorize complex sequences and patterns to prove your cognitive retention and mental clarity.",
    category: EventCategory.NON_TECHNICAL,
    rules: ["Increasing difficulty levels", "Time-based retention", "Solo participation", "High-score system"],
    timing: "02:00 PM - 03:00 PM",
    prize: "₹1000 + Certificate",
    fee: 300,
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800",
    maxMembers: 1,
    coordinators: [{ name: "Kavya J" }]
  },
  {
    id: "nontech-quick-talk",
    title: "QUICKTALK",
    description: "Express your views with wit and speed. Tackle random topics on the spot with clarity and technical flair.",
    category: EventCategory.NON_TECHNICAL,
    rules: ["Topic provided on spot", "1 min preparation", "2 mins speaking", "Judged on fluency & content"],
    timing: "03:00 PM - 04:30 PM",
    prize: "₹1500 + Certificate",
    fee: 300,
    image: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?auto=format&fit=crop&q=80&w=800",
    maxMembers: 1,
    coordinators: [{ name: "Hari Prasad" }]
  },
  {
    id: "nontech-prompt-mastery",
    title: "PROMPT MASTERY",
    description: "The modern engineer's edge. Use LLMs to generate the most accurate, creative, or complex outputs using precise prompt engineering.",
    category: EventCategory.NON_TECHNICAL,
    rules: ["AI tool provided", "Specific goals per round", "Solo Participation", "Judged on prompt efficiency"],
    timing: "10:30 AM - 12:30 PM",
    prize: "₹2000 + Certificate",
    fee: 300,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    maxMembers: 1,
    coordinators: [{ name: "Logeshwari K" }]
  }
];

export const SPEAKERS: Speaker[] = [
  {
    id: "s1",
    name: "Dr. Aravind Swamy",
    role: "Director of Smart Grid Research",
    bio: "Pioneer in renewable energy integration and microgrid technologies with 20+ years of experience.",
    institution: "IIT Madras / Tesla Energy Lab",
    image: "https://picsum.photos/seed/speaker1/400/400",
    time: "09:30 AM",
    topic: "The Future of Smart Grids in India"
  },
  {
    id: "s2",
    name: "Er. Meera Nair",
    role: "Senior Systems Architect",
    bio: "Leading architect for next-generation EV charging infrastructure across Southeast Asia.",
    institution: "Tata Motors Electric",
    image: "https://picsum.photos/seed/speaker2/400/400",
    time: "10:45 AM",
    topic: "EV Infrastructure: Challenges & Opportunities"
  }
];

export const SCHEDULE: ScheduleItem[] = [
  { time: "08:30 AM", activity: "Registration & Breakfast", type: "General", venue: "Main Gate" },
  { time: "09:15 AM", activity: "Inauguration Ceremony", type: "Ceremony", venue: "Main Auditorium" },
  { time: "10:30 AM", activity: "Keynote Session 1", type: "Lecture", venue: "Main Auditorium" },
  { time: "11:30 AM", activity: "Technical Events Begin", type: "Event", venue: "Respective Labs" },
  { time: "01:00 PM", activity: "Lunch Break", type: "General", venue: "Food Court" },
  { time: "02:00 PM", activity: "Afternoon Competitions", type: "Event", venue: "Seminar Hall" },
  { time: "04:30 PM", activity: "Valedictory & Awards", type: "Ceremony", venue: "Main Auditorium" }
];

export const SPONSORS: Sponsor[] = [
  { id: "sp1", name: "ABB", tier: "Title", logo: "https://picsum.photos/seed/abb/200/200" },
  { id: "sp2", name: "Siemens", tier: "Gold", logo: "https://picsum.photos/seed/siemens/200/200" },
  { id: "sp3", name: "L&T Electrical", tier: "Gold", logo: "https://picsum.photos/seed/lt/200/200" },
  { id: "sp4", name: "Havells", tier: "Silver", logo: "https://picsum.photos/seed/havells/200/200" }
];
