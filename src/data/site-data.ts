export type CourseCategory = "Professional Excellence" | "Wellbeing & Personal Development";

export interface Course {
  slug: string;
  title: string;
  shortTitle: string;
  category: CourseCategory;
  eyebrow: string;
  headline: string;
  summary: string;
  description: string;
  duration: string;
  format: string;
  level: string;
  fee?: string;
  homeDescription?: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  outcome: string;
  idealFor: string[];
  sections?: {
    title: string;
    points: string[];
  }[];
  featured?: boolean;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  year: string;
  detail: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  text: string;
  source: string;
  initials: string;
}

export const SITE = {
  name: "Evolve & Empower Academy",
  shortName: "Evolve & Empower",
  tagline: "Confidence, Not Just a Course.",
  url: "https://www.evolveempoweracademy.com",
  phoneDisplay: "+91 91680 21714",
  phoneRaw: "+919168021714",
  whatsappNumber: "919168021714",
  whatsappUrl:
    "https://wa.me/919168021714?text=Hello%20Evolve%20%26%20Empower%20Academy%2C%20I%20would%20like%20to%20book%20a%20free%20consultation.",
  email: "nabanitadey@evolveempoweracademy.com",
  emailAlt: "evolveempoweracademy@gmail.com",
  address: "11th Floor, Tower 2, Phoenix Fountainhead, Plot No. 207, Nagar Road, Viman Nagar, Pune – 411014",
  addressShort: "Viman Nagar, Pune",
  hours: "Mon – Sat · 9:00 AM – 6:00 PM",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Phoenix+Fountainhead,+Viman+Nagar,+Pune+411014&output=embed",
  mapsLinkUrl:
    "https://www.google.com/maps/search/?api=1&query=Phoenix+Fountainhead,+Viman+Nagar,+Pune+411014",
};

export const STATS = [
  { value: "10,000+", label: "Students Counselled" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "15+", label: "Years Experience" },
  { value: "5.0★", label: "Google Rating" },
];

export const AIRLINES = [
  { name: "Air India", note: "National Carrier" },
  { name: "IndiGo", note: "India's Largest Airline" },
  { name: "Emirates", note: "Dubai International" },
  { name: "Qatar Airways", note: "5-Star Global Carrier" },
  { name: "Vistara", note: "Full-Service Aviation" },
  { name: "Lufthansa", note: "European Flag Carrier" },
  { name: "Akasa Air", note: "Modern Indian Fleet" },
  { name: "Oman Air", note: "Middle East Hospitality" },
];

export const FOUNDER = {
  name: "Dr. Nabanita Dey",
  title: "Founder, Lead Aviation Trainer & Holistic Wellness Mentor",
  credentialsLine: "PhD in Yoga & Meditation · Air India Flying Star Awardee · Certified Hospitality & Soft Skills Consultant",
  portrait: "/images/dr-nabanita-dey-real.jpg",
  portraitAlt: "/images/founder-portrait-alt.png",
  quote:
    "To achieve success in life, you need confidence — not just another long course. We believe in making you, rather than making money.",
  bio: [
    "As a senior aviation trainer, consultant, and former Air India Flying Star Awardee, Dr. Nabanita Dey has shaped future cabin crew, hospitality professionals, students, and working leaders by bridging theoretical learning with real-world airline and corporate standards.",
    "Over her 15+ year career, she has contributed to aviation institutes and emerging organizations by designing practical training modules, refining grooming and passenger-experience standards, and mentoring individuals through high-stakes interviews.",
    "Holding a PhD in Yoga and Meditation alongside credentials from Frankfinn, Yoga Alliance (RYS 200), British Learning UK, and UVAS Ayurveda, she weaves emotional intelligence, mindfulness, and holistic well-being into every program — creating composed, resilient professionals built to thrive in demanding environments.",
  ],
  highlights: [
    { label: "Aviation Excellence", value: "Air India Flying Star Award (2014) & Frankfinn Diploma (2006)" },
    { label: "Holistic Mastery", value: "PhD in Yoga & Meditation · Yoga Alliance RYS 200 (Kovalam)" },
    { label: "Academic Leadership", value: "Diploma in School Management & Administration, British Learning UK" },
    { label: "Nutrition & Wellness", value: "Certified Nutrition Practitioner, UVAS Ayurveda (IAA Affiliated)" },
  ],
};

export const TRAINER_EXPERIENCE_LOGOS = [
  {
    id: "air-india-express",
    name: "Air India Express",
    image: "/images/brands/air-india-express.png",
  },
  {
    id: "alliance-air",
    name: "Alliance Air",
    image: "/images/brands/alliance-air.png",
  },
  {
    id: "itc-hotels",
    name: "ITC Hotels Limited",
    image: "/images/brands/itc-hotels.png",
  },
  {
    id: "yoga-alliance",
    name: "Yoga Alliance",
    image: "/images/brands/yoga-alliance.png",
  },
];

export const CERTIFICATE_LOGOS = [
  {
    id: "yuva",
    name: "Yoga University of the Americas (YUVA), Florida, USA",
    image: "/images/certs/yuva-logo.png",
  },
  {
    id: "padmakarma",
    name: "Padmakarma",
    image: "/images/certs/padmakarma-logo.png",
  },
  {
    id: "yoga-emblem",
    name: "Yoga & Holistic Wellness",
    image: "/images/certs/yoga-emblem-logo.png",
  },
];

export const MOUSUMI_DEB = {
  name: "Mousumi Deb",
  role: "Educator | Mentor | Guide",
  tagline: "Empowering Minds · Building Resilience",
  headline:
    "MSc, M.Ed., NET and a Mental Wellbeing Coach with 10+ years of teaching experience.",
  portrait: "/images/mousumi-deb.jpg",
  bio: "With a background in Life Sciences and Education, she gives learners practical skills for the emotional, psychological and social challenges of modern life. Her approach combines education, mindfulness, self-awareness and everyday wellbeing strategies.",
  closing:
    "At EEA, we do not simply prepare people for jobs. We help them understand themselves, develop their potential and become the right person for the right role.",
  motto: "Evolve with awareness. Empower your future. Learn · Grow · Thrive",
};

export const ABOUT_CONTENT = {
  heroTitle: "About Evolve & Empower Academy",
  headline: "More than an institute. We create potential.",
  intro: [
    "Evolve & Empower Academy (EEA) is a career and personality development academy in Pune. We prepare students, graduates, freshers and aspiring professionals for careers in aviation, hospitality and the corporate world.",
    "Many capable young people complete their education with a qualification but without a clear direction. They may know their subject, yet freeze in an interview, hesitate to speak in a group or feel unsure about which career suits them. They rarely lack talent. What they need is guidance, practice and self-belief. EEA was created to provide all three.",
  ],
  vision:
    "Our vision is to be a trusted centre for holistic development, where every learner evolves into a mindful, confident and capable individual, empowered to find the right opportunity and make a positive difference.",
  mission:
    "Our mission is to unlock each learner's potential through practical training, honest guidance and personal attention.",
  intelligences: [
    { code: "IQ", text: "IQ helps learners think smart and solve problems." },
    { code: "EQ", text: "EQ helps them connect deeply and communicate with empathy." },
    { code: "SQ", text: "SQ helps them lead with purpose and act with integrity." },
    { code: "AQ", text: "AQ helps them adapt quickly and stay strong through change." },
  ],
  intelligencesClosing:
    "Every job role needs its own blend of these qualities, so we develop them together and help each person build the right balance for the career they want.",
  mindfulnessText:
    "Mindfulness runs through every aspect of our training. It shapes how learners listen, speak, present themselves, work in teams and respond under pressure. This holistic approach develops the mind, emotions, values, professional presence and career skills as one.",
  practiceMethods: [
    "Role-plays",
    "Industrial Training",
    "Grooming Sessions",
    "Group Discussions",
    "Mock Interviews",
  ],
  mindfulnessClosing:
    "Learners practise the situations they will face at work. Regular feedback helps them improve with confidence.",
  drNabanitaCredentials:
    "PhD · MSc in Yoga · Yoga Alliance USA Certified, Child Psychology, Ayurvedic Nutrition",
  drNabanitaRole: "Lead Trainer · Aviation · Hospitality · Soft Skills · Leadership",
  drNabanitaLiveBio: [
    "An Author, ex Air India Cabin Crew, Yoga Alliance USA Certified coach and Lead Trainer, with over 15 years of experience across aviation, hospitality and corporate training and hands-on experience in Training and Development across India. Awarded by Air India.",
    "She has designed curriculum, mentored trainees and prepared candidates for professional development. She also coaches executives in communication, conflict resolution and leadership. Her background in yoga brings emotional intelligence, stress management and mindfulness into every session.",
  ],
};

export const CERTIFICATES: Certificate[] = [
  {
    id: "air-india",
    title: "Flying Star Award",
    issuer: "Air India — Star Alliance Member",
    year: "2014",
    detail: "Awarded for full availability, exemplary inflight service standards, and optimum flying performance.",
    image: "/images/certs/air-india-flying-star.jpg",
  },
  {
    id: "frankfinn",
    title: "Diploma in Aviation, Hospitality & Travel Management",
    issuer: "Frankfinn Institute of Air Hostess Training, Kolkata",
    year: "2006",
    detail: "One-year professional diploma covering cabin crew protocols, hospitality etiquette, and travel operations.",
    image: "/images/certs/frankfinn-diploma.jpg",
  },
  {
    id: "yoga-alliance",
    title: "Hatha Yoga 200-Hour Certification (RYS 200)",
    issuer: "Padmakarma · Yoga Alliance & Yoga Alliance UK",
    year: "2015",
    detail: "Internationally recognized 200-hour teacher training certification awarded in Trivandrum, Kerala.",
    image: "/images/certs/yoga-alliance-rys200.jpg",
  },
  {
    id: "british-learning",
    title: "Diploma in School Management & Administration",
    issuer: "British Learning, UK (Grade A · 120 Hours)",
    year: "2021",
    detail: "International academic leadership and institutional training quality certification.",
    image: "/images/certs/british-learning-uk.jpg",
  },
  {
    id: "uvas-ayurveda",
    title: "Ayurvedic Nutrition Certification",
    issuer: "UVAS Ayurveda · International Academy of Ayurveda (IAA)",
    year: "2020",
    detail: "Three-month holistic nutrition program supporting maternal wellness, balance, and healthy living.",
    image: "/images/certs/uvas-ayurveda.jpg",
  },
];

export const FLAGSHIP_COURSE = {
  eyebrow: "Flagship Short-Term Program",
  title: "45-Day Personality Development & Employability Skills",
  tagline: "Become job-ready in 45 days — save your time, money, and effort with practical, classroom-led training.",
  duration: "45 Days (1.5 Months)",
  schedule: "5 Days / Week · 1.5 Hours / Session",
  totalHours: "50–60 Practical Hours",
  fee: "₹25,000",
  feeNote: "All-inclusive premium plan with mock interviews & placement support",
  modules: [
    {
      index: "01",
      name: "Personality Development",
      topics: "Confidence building, positive attitude, posture & executive body language",
      hours: "8 Hours",
    },
    {
      index: "02",
      name: "Grooming Skills",
      topics: "Personal grooming, corporate dressing, skincare basics & social etiquette",
      hours: "5 Hours",
    },
    {
      index: "03",
      name: "Spoken English",
      topics: "Daily conversation, vocabulary expansion, pronunciation & fluency drills",
      hours: "15 Hours",
    },
    {
      index: "04",
      name: "Interview Preparation",
      topics: "Resume building, HR & tricky questions, 1-on-1 mock interviews",
      hours: "8 Hours",
    },
    {
      index: "05",
      name: "Leadership Skills",
      topics: "Decision making, ownership, teamwork & calm composure under pressure",
      hours: "5 Hours",
    },
    {
      index: "06",
      name: "Group Discussion Skills",
      topics: "Structuring arguments, initiating discussions, active listening & rebuttals",
      hours: "5 Hours",
    },
    {
      index: "07",
      name: "Soft Skills Training",
      topics: "Workplace communication, emotional intelligence & professional ethics",
      hours: "5 Hours",
    },
  ],
  included: [
    "Curated study material & practice workbooks",
    "Practical mock rounds & real industry overview",
    "Personalized 1-on-1 mock interviews with feedback",
    "Daily English speaking practice sessions",
    "Individual personality & confidence assessment",
    "Dedicated job assistance until placement across industries",
  ],
  outcomes: [
    "Speak English fluently and without hesitation",
    "Carry a confident, poised personal presence",
    "Perform strongly in HR & panel interviews",
    "Demonstrate natural leadership and teamwork",
    "Communicate clearly in corporate & social settings",
    "Graduate genuinely job-ready across industries",
  ],
};

export const PROGRAMME_PHOTOS = {
  // Pexels photo 32829123
  aviation: {
    image: "/images/aviation-cabin-service.jpg",
    imageAlt: "Two cabin crew members working in the aisle of a passenger aircraft",
  },
  // Pexels photo 37680832
  hospitality: {
    image: "/images/hospitality-hotel-reception.jpg",
    imageAlt: "A hotel receptionist speaking with a guest at the front desk",
  },
  // Pexels photo 5668762
  corporate: {
    image: "/images/corporate-team-presentation.jpg",
    imageAlt: "A woman explaining a chart on a whiteboard to her colleagues",
  },
  // Pexels photo 4344878
  interview: {
    image: "/images/career-interview.jpg",
    imageAlt: "A candidate speaking with two interviewers across a table",
  },
  // Pexels photo 23496668
  group: {
    image: "/images/personality-group-discussion.jpg",
    imageAlt: "Four young adults talking and smiling around a table",
  },
  // Pexels photo 5212669
  digitalWellbeing: {
    image: "/images/digital-wellbeing-teens-phone.jpg",
    imageAlt: "Students gathered around a smartphone at a classroom table",
  },
  // Pexels photo 6957977
  mindfulness: {
    image: "/images/mindfulness-meditation-practice.jpg",
    imageAlt: "A young woman sitting cross-legged on a mat with her eyes closed",
  },
  // Pexels photo 14751166
  resilience: {
    image: "/images/wellbeing-journaling.jpg",
    imageAlt: "A young woman writing in a journal by a window",
  },
} as const;

export const COURSES: Course[] = [
  {
    slug: "aviation-professional-excellence",
    title: "Aviation Professional Excellence",
    shortTitle: "Aviation Excellence",
    category: "Professional Excellence",
    eyebrow: "Aviation Training Program",
    headline: "Build a Rewarding Career in Aviation",
    summary:
      "Get ready for the cabin, the counter and the terminal — grooming, communication, passenger handling, and airline interview preparation.",
    description:
      "Get ready for the cabin, the counter and the terminal. Airlines look closely at grooming, voice, attitude and the way you handle people. This programme prepares you for those expectations, from greeting a passenger to staying calm when a flight is delayed, and for the airline interview itself.",
    homeDescription:
      "Prepare for a career in aviation with training in passenger services, airport operations, professional grooming, communication, customer experience and workplace readiness.",
    duration: "4 Months",
    format: "Classroom · Viman Nagar, Pune",
    level: "Eligibility: 10+2 or equivalent",
    fee: "₹85,000",
    ...PROGRAMME_PHOTOS.aviation,
    featured: true,
    highlights: [
      "1. The aviation industry",
      "2. Airport and ground operations",
      "3. In-flight service and safety",
      "4. Passenger handling",
      "5. Grooming and communication",
      "6. Airline interview preparation",
    ],
    outcome:
      "Cabin crew, ground staff, check-in, ticketing, lounge and airport customer service.",
    idealFor: ["10+2 or equivalent"],
  },
  {
    slug: "hospitality-professional-excellence",
    title: "Hospitality Professional Excellence",
    shortTitle: "Hospitality Excellence",
    category: "Professional Excellence",
    eyebrow: "Hospitality Training Program",
    headline: "Build a Rewarding Career in Hospitality",
    summary:
      "Learn how to welcome, serve and support guests with warmth, good manners, and calm service recovery.",
    description:
      "Great hospitality depends on how a guest feels. You learn how to welcome, serve and support guests with warmth and good manners, including on the days when something goes wrong and they need you most.",
    homeDescription:
      "Develop the confidence and service skills to excel in hotels and hospitality. Master guest relations, service excellence, etiquette, communication and professional presentation.",
    duration: "4 Months",
    format: "Classroom · Viman Nagar, Pune",
    level: "Eligibility: 10+2 or equivalent",
    fee: "₹85,000",
    ...PROGRAMME_PHOTOS.hospitality,
    featured: true,
    highlights: [
      "1. The hospitality industry",
      "2. Front office and reception",
      "3. Food and beverage service",
      "4. Guest relations and etiquette",
      "5. Complaints and service recovery",
      "6. Career preparation",
    ],
    outcome:
      "Front office executive, guest relations, concierge and lobby roles, event and banquet service.",
    idealFor: ["10+2 or equivalent"],
  },
  {
    slug: "corporate-professional-excellence",
    title: "Corporate Professional Excellence",
    shortTitle: "Corporate Excellence",
    category: "Professional Excellence",
    eyebrow: "Corporate Training Program",
    headline: "Build a Rewarding Career in the Corporate World",
    summary:
      "Build everyday office skills — emails, meetings, etiquette, teamwork, group discussions, and interview readiness.",
    description:
      "Build the skills that offices expect from day one. Many freshers hold a degree but have had little practice in emails, meetings, etiquette or teamwork. This programme builds those everyday office skills and prepares you for group discussions and interviews.",
    homeDescription:
      "Build essential workplace competencies through business communication, spoken English, corporate etiquette, teamwork, digital productivity and professional behaviour.",
    duration: "4 Months",
    format: "Classroom · Viman Nagar, Pune",
    level: "Eligibility: 10+2 or equivalent",
    fee: "₹85,000",
    ...PROGRAMME_PHOTOS.corporate,
    featured: true,
    highlights: [
      "1. The corporate workplace",
      "2. Business communication",
      "3. Etiquette and professional image",
      "4. Teamwork and relationships",
      "5. Productivity and digital skills",
      "6. Career launch",
    ],
    outcome:
      "Office or admin executive, HR assistant, customer relations, sales and customer support, front desk associate, call centre agent, administration jobs.",
    idealFor: ["10+2 or equivalent"],
  },
  {
    slug: "professional-readiness-programme-prp",
    title: "Professional Readiness Programme",
    shortTitle: "PRP",
    category: "Professional Excellence",
    eyebrow: "Career Direction",
    headline: "Not sure which career to choose? Start here.",
    summary:
      "Understand your strengths and interests, choose a direction, and build job-ready skills that work in any industry.",
    description:
      "PRP helps you understand your strengths and interests, choose a direction and build job-ready skills that work in any industry. It suits students without a fixed plan, graduates after a gap and people returning to work after a break.",
    homeDescription:
      "A comprehensive career-development programme combining communication, personality development, emotional intelligence, adaptability and professional skills to prepare you for the world of work.",
    duration: "6 Months",
    format: "Classroom · Viman Nagar, Pune",
    level: "Eligibility: 10+2; any industry",
    fee: "₹1,20,000",
    ...PROGRAMME_PHOTOS.interview,
    highlights: [
      "1. Know yourself",
      "2. Career mapping",
      "3. Professional communication",
      "4. Grooming and workplace etiquette",
      "5. Teamwork and problem-solving",
      "6. Job readiness",
    ],
    outcome:
      "Banking and financial services, retail, IT-enabled services, sales and administration.",
    idealFor: ["10+2, for any industry", "Students without a fixed plan", "Graduates after a gap", "Career returners"],
  },
  {
    slug: "personality-excellence-mastery",
    title: "Personality Excellence & Mastery",
    shortTitle: "Personality Mastery",
    category: "Professional Excellence",
    eyebrow: "Presence & Leadership",
    headline: "Speak with confidence. Carry yourself with presence.",
    summary:
      "Communicate clearly, manage your emotions, and present yourself well through practical sessions and video-recorded feedback.",
    description:
      "This course helps you communicate clearly, manage your emotions and present yourself well. You practise in every session and use video recordings to see your own progress.",
    homeDescription:
      "Transform your personality, confidence and self-expression through IQ, EQ, SQ and AQ, communication, grooming, mindfulness and interpersonal development.",
    duration: "2 Months",
    format: "Classroom · Viman Nagar, Pune",
    level: "Age 16+ · No qualification required",
    fee: "₹24,999",
    ...PROGRAMME_PHOTOS.group,
    highlights: [
      "1. IQ: Think Smart",
      "2. EQ: Connect Deeply",
      "3. SQ: Lead with Purpose",
      "4. AQ: Adapt Quickly",
      "5. Personal presence",
      "6. Leadership and public speaking",
      "7. Personality development",
      "8. Communication",
      "9. Soft Skills",
    ],
    outcome:
      "Stronger interviews, confident public speaking, better teamwork and readiness for leadership.",
    idealFor: ["Age 16 and above", "No qualification needed"],
  },
  {
    slug: "digital-wellbeing-for-teens",
    title: "Digital Wellbeing for Teens",
    shortTitle: "Digital Wellbeing",
    category: "Wellbeing & Personal Development",
    eyebrow: "Teen Digital Wellbeing",
    headline: "Use your screen. Don't let it use you.",
    summary:
      "Help teens notice how screen habits affect sleep, study, mood and self-esteem, and build a healthier balance they can keep.",
    description:
      "Use your screen. Don't let it use you. Phones and social media are part of teenage life. This course helps teens notice how their screen habits affect sleep, study, mood and self-esteem, and build a healthier balance they can keep.",
    homeDescription:
      "Develop healthy digital habits, manage screen time, navigate social media responsibly and create a better balance between studies, sleep and everyday life.",
    duration: "2 hrs/week",
    format: "Online",
    level: "Ages 13–19",
    fee: "₹15,000",
    ...PROGRAMME_PHOTOS.digitalWellbeing,
    highlights: [
      "1. My digital life",
      "2. Social media and self-esteem",
      "3. Safe and respectful online",
      "4. A healthy balance",
    ],
    outcome: "Healthier screen habits, better focus and safer choices online.",
    idealFor: ["Ages 13 to 19", "Online"],
  },
  {
    slug: "mindfulness-mental-resilience",
    title: "Mindfulness & Mental Resilience",
    shortTitle: "Mindfulness",
    category: "Wellbeing & Personal Development",
    eyebrow: "Mindfulness Programme",
    headline: "Find your calm before the pressure finds you.",
    summary:
      "Simple breathing, attention and relaxation techniques learners can use at home, in class, or before an important moment.",
    description:
      "Find your calm before the pressure finds you. Exams, expectations and busy days can leave the mind crowded. Learners practise simple breathing, attention and relaxation techniques they can use at home, in class or before an important moment.",
    homeDescription:
      "Learn practical mindfulness, breathing and relaxation techniques to improve focus, manage stress, regulate emotions and develop a calmer approach to challenges.",
    duration: "2 hrs/week",
    format: "Online",
    level: "Ages 13–22",
    fee: "₹15,000",
    ...PROGRAMME_PHOTOS.mindfulness,
    highlights: [
      "1. Understanding stress",
      "2. Breath and body",
      "3. Attention and calm",
      "4. Mindfulness every day",
    ],
    outcome:
      "A calmer approach to exams and interviews, better attention and a daily practice of your own.",
    idealFor: ["Ages 13 to 22", "Online"],
  },
  {
    slug: "mental-resilience-wellbeing-skills",
    title: "Mental Resilience & Wellbeing Skills",
    shortTitle: "Mental Resilience",
    category: "Wellbeing & Personal Development",
    eyebrow: "Wellbeing Skills Programme",
    headline: "Bend, recover and keep moving forward.",
    summary:
      "Build practical skills to manage strong emotions, think clearly under pressure, and recover after disappointment.",
    description:
      "Bend, recover and keep moving forward. Setbacks are part of study, work and relationships. This course builds the skills to manage strong emotions, think clearly under pressure and recover after disappointment.",
    homeDescription:
      "Strengthen emotional resilience, self-awareness, positive thinking and coping skills to navigate academic, personal and professional challenges with confidence.",
    duration: "2 hrs/week",
    format: "Online",
    level: "Ages 16–28",
    fee: "₹15,000",
    ...PROGRAMME_PHOTOS.resilience,
    highlights: [
      "1. Understanding resilience",
      "2. Managing emotions",
      "3. Helpful thinking",
      "4. Moving forward",
    ],
    outcome: "Steadier emotions, clearer thinking under pressure and healthier relationships.",
    idealFor: ["Ages 16 to 28", "Online"],
  },
  {
    slug: "adolescent-self-care-toolkit",
    title: "Adolescent Self-Care Toolkit",
    shortTitle: "Self-Care Toolkit",
    category: "Wellbeing & Personal Development",
    eyebrow: "Teen Wellbeing Programme",
    headline: "Small daily habits for a stronger you.",
    summary:
      "Teens put together a personal toolkit of everyday habits for body care, feelings, friendships, and knowing when to ask for support.",
    description:
      "Small daily habits for a stronger you. Growing up brings changes in body, feelings and friendships. Teens put together a personal toolkit of everyday habits that help them look after themselves and know when to ask for support.",
    homeDescription:
      "Empower adolescents with practical self-care, hygiene, healthy routines, emotional awareness and positive lifestyle habits for a confident and balanced growing-up journey.",
    duration: "2 hrs/week",
    format: "Online",
    level: "Ages 13–19",
    fee: "₹15,000",
    // Pexels photo 8055796.
    image: "/images/adolescent-self-care-notebook.jpg",
    imageAlt: "A teenager writing in a notebook at the kitchen table",
    highlights: [
      "1. Caring for my body",
      "2. Understanding my feelings",
      "3. Friendships and self-respect",
      "4. My self-care toolkit",
    ],
    outcome: "Healthy routines, stronger self-respect and the confidence to ask for help.",
    idealFor: ["Ages 13 to 19", "Online"],
  },
];

export const FOCUS_AREAS = [
  { num: "01", title: "Step Beyond Comfort Zones", desc: "Embrace new challenges with guided support and steady momentum." },
  { num: "02", title: "Unshakeable Confidence", desc: "Replace hesitation with quiet, grounded self-belief in every room." },
  { num: "03", title: "Authentic Self-Worth", desc: "Value your voice, strengths, and story without comparison." },
  { num: "04", title: "Career Opportunities", desc: "Unlock wider roles across aviation, hospitality, and corporate sectors." },
  { num: "05", title: "Critical Thinking", desc: "Evaluate situations clearly and respond with thoughtful composure." },
  { num: "06", title: "Decisive Judgment", desc: "Make timely, balanced decisions in interviews and leadership." },
  { num: "07", title: "Positive Habit Building", desc: "Identify limiting patterns and replace them with disciplined routines." },
  { num: "08", title: "Practical Problem Solving", desc: "Approach pressure logically to craft calm, workable solutions." },
  { num: "09", title: "Strong Work Ethics", desc: "Embody integrity, punctuality, accountability, and professional grace." },
];

export const AUDIENCES = [
  {
    title: "Working Professionals",
    desc: "Sharpen executive presence, leadership poise, and communication for your next career leap.",
    tag: "Growth & Leadership",
  },
  {
    title: "College Students",
    desc: "Become genuinely interview-ready with fluent English, GD mastery, and polished soft skills.",
    tag: "Placement Ready",
  },
  {
    title: "School Students",
    desc: "Build a strong early foundation in confidence, posture, public speaking, and positive habits.",
    tag: "Early Foundation",
  },
  {
    title: "Homemakers",
    desc: "Rediscover your confidence, update professional presence, and re-enter the workforce gracefully.",
    tag: "Fresh Chapters",
  },
];

export const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Book a Free Consultation",
    desc: "A warm, no-obligation conversation to understand your goals, challenges, and timeline.",
  },
  {
    step: "02",
    title: "Receive a Personalized Plan",
    desc: "A clear, practical learning roadmap tailored to your career stage or wellness needs.",
  },
  {
    step: "03",
    title: "Train with Experienced Mentors",
    desc: "Hands-on classroom coaching, real mock rounds, and direct feedback from Dr. Nabanita Dey.",
  },
  {
    step: "04",
    title: "Achieve Real Transformation",
    desc: "Step forward with lasting confidence, interview readiness, and ongoing placement guidance.",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Confidence Over Long Courses",
    desc: "Focused, short-term programs designed to save your time, energy, and fees — no unnecessary filler.",
  },
  {
    title: "Airline-Caliber Mentorship",
    desc: "Guided by a former Air India Flying Star Awardee with 15+ years of real industry and training expertise.",
  },
  {
    title: "Practical, Classroom-First Learning",
    desc: "Live mock interviews, simulated GDs, grooming labs, and daily speaking drills — never passive slides.",
  },
  {
    title: "Holistic Mind-Body Approach",
    desc: "Backed by a PhD in Yoga & Meditation to cultivate calm composure under high-pressure situations.",
  },
  {
    title: "Personal Attention & Support",
    desc: "Small cohorts ensure candid individual feedback, tailored guidance, and placement support until you succeed.",
  },
  {
    title: "Transparent & Accessible",
    desc: "Clear fee structure (₹25,000 all-inclusive for the 45-day flagship program) with zero hidden charges.",
  },
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Rupesh Bhosale",
    rating: 5,
    date: "March 2026",
    text: "Overall, Evolve & Empower Academy is a great place for anyone looking to build confidence, develop new skills, and achieve their goals. Highly recommended!",
    source: "Google Review",
    initials: "RB",
  },
  {
    id: "r2",
    name: "Nishant Salunkhe",
    rating: 5,
    date: "March 2026",
    text: "It was worth having class. Good infrastructure and a very supportive learning atmosphere.",
    source: "Google Review",
    initials: "NS",
  },
  {
    id: "r3",
    name: "Karan Lone",
    rating: 5,
    date: "March 2026",
    text: "All teachers are good and genuinely attentive to helping every student improve.",
    source: "Google Review",
    initials: "KL",
  },
  {
    id: "r4",
    name: "Sumit Makone",
    rating: 5,
    date: "March 2026",
    text: "Good teaching and practical guidance throughout the sessions.",
    source: "Google Review",
    initials: "SM",
  },
  {
    id: "r5",
    name: "Pradip Kale",
    rating: 5,
    date: "March 2026",
    text: "A truly positive academy experience — five stars from me.",
    source: "Google Review",
    initials: "PK",
  },
];

export const FAQS = [
  {
    q: "What are the programme fees and durations?",
    a: "Aviation, Hospitality, and Corporate Professional Excellence are 4 Months (₹85,000 each). PRP is 6 Months (₹1,20,000), Personality Excellence & Mastery is 2 Months (₹24,999), and all 4 online Wellbeing programmes are 2 hrs/week (₹15,000 each).",
  },
  {
    q: "Where are offline classes held?",
    a: "At Phoenix Fountainhead, Viman Nagar, Pune – 411014. Live online batches are also available.",
  },
  {
    q: "Do you help with Cabin Crew & job placements?",
    a: "Yes. We provide mock interviews, resume coaching, grooming prep, and ongoing job assistance across aviation, hospitality, and corporate roles.",
  },
  {
    q: "Who can join the programs?",
    a: "Working professionals, college students, school students, and homemakers — batches welcome both beginners and experienced candidates.",
  },
  {
    q: "How do I book a free consultation?",
    a: "Click Book Consultation, call +91 91680 21714, or message us on WhatsApp.",
  },
];
