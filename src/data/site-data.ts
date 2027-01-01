export type CourseCategory = "Career & Communication" | "Aviation & Presence" | "Holistic Wellness";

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
  url: "https://evolveempoweracademy.com",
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
  portrait: "/images/founder-portrait.png",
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
  portrait: "/images/mousumi-deb.png",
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

export const COURSES: Course[] = [
  {
    slug: "cabin-crew-training",
    title: "Cabin Crew Training",
    shortTitle: "Cabin Crew",
    category: "Aviation & Presence",
    eyebrow: "Aviation Readiness",
    headline: "Prepare for a Distinguished Career in the Skies",
    summary:
      "Airline-grade grooming, passenger service excellence, safety awareness, and mock interview mastery designed by a former Air India Flying Star Awardee.",
    description:
      "Dreaming of earning your wings? Our Cabin Crew Training program equips aspiring aviation professionals with the poise, communication clarity, grooming precision, and interview composure demanded by domestic and international airlines.",
    duration: "Short-Term Intensive",
    format: "Classroom · Pune & Live Online",
    level: "Beginners & Aspiring Crew",
    image: "/images/orbit-aviation.jpg",
    imageAlt: "Indian cabin crew member in a tailored navy blazer beside sunlit airport terminal windows",
    featured: true,
    highlights: [
      "Airline grooming, uniform styling & personal presentation standards",
      "Passenger communication, hospitality & inflight customer handling",
      "Realistic cabin crew mock interviews & assessment-day simulations",
      "Posture, vocal clarity, smile poise & confident body language",
      "Practical domestic and international airline industry orientation",
    ],
    outcome:
      "Walk into airline open days and final interviews industry-ready, composed, and equipped to stand out from hundreds of applicants.",
    idealFor: ["Aviation aspirants", "Recent graduates (12th+)", "Hospitality candidates", "Career switchers"],
  },
  {
    slug: "personality-development",
    title: "Personality Development",
    shortTitle: "Personality Dev",
    category: "Career & Communication",
    eyebrow: "Core Transformation",
    headline: "Unlock Your True Potential & Quiet Confidence",
    summary:
      "Build deep self-belief, magnetic presence, expressive body language, and a resilient mindset that leaves a lasting impression everywhere you go.",
    description:
      "Personality development is the foundation of personal and professional success. Whether you are a student preparing for placements, a working professional seeking growth, or a homemaker stepping back into the world, we guide you to become the most composed, confident version of yourself.",
    duration: "45 Days / Flexible Tracks",
    format: "Classroom · Pune & Live Online",
    level: "All Levels",
    image: "/images/program-personality.jpg",
    imageAlt: "Small-group personality development and confidence workshop in a sunlit Pune classroom",
    featured: true,
    highlights: [
      "Build genuine self-confidence and overcome hesitation",
      "Strengthen verbal and non-verbal communication clarity",
      "Cultivate a positive, growth-oriented mindset",
      "Refine posture, eye contact, and presentation presence",
      "Conquer stage fright and fear of public speaking",
    ],
    outcome:
      "Become noticeably more expressive, composed, and prepared to navigate interviews, boardrooms, and everyday conversations with clarity.",
    idealFor: ["College students", "School learners", "Working professionals", "Homemakers"],
  },
  {
    slug: "spoken-english",
    title: "Spoken English",
    shortTitle: "Spoken English",
    category: "Career & Communication",
    eyebrow: "Global Fluency",
    headline: "Speak English with Natural Fluency & Poise",
    summary:
      "Move past hesitation through guided conversation, pronunciation clarity, practical vocabulary, and daily confidence-building speaking practice.",
    description:
      "Clear, natural English opens doors across careers and cultures. Our Spoken English program moves beyond dry textbook rules — emphasizing real-world speaking drills, neutral pronunciation, active listening, and effortless sentence flow.",
    duration: "15+ Core Hours / Intensive",
    format: "Interactive Small Batches",
    level: "Beginner to Intermediate",
    image: "/images/spoken-english.jpg",
    imageAlt: "Two professionals practicing fluent spoken English conversation in a sunlit studio",
    featured: true,
    highlights: [
      "Practical grammar essentials and natural sentence formation",
      "Vocabulary building and clear, confident pronunciation",
      "Structured daily conversation and role-play practice",
      "Sharper listening and comprehension in real-time dialogue",
      "Targeted techniques to eliminate hesitation and mother-tongue anxiety",
    ],
    outcome:
      "Communicate fluently in English — articulating your ideas clearly during interviews, client calls, presentations, and social conversations.",
    idealFor: ["Job seekers", "College students", "Aviation aspirants", "Professionals & homemakers"],
  },
  {
    slug: "interview-preparation",
    title: "Interview Preparation",
    shortTitle: "Interview Prep",
    category: "Career & Communication",
    eyebrow: "Career Launch",
    headline: "Walk Into Every Interview Prepared to Win",
    summary:
      "Master HR and panel questions, craft sharp self-introductions, polish your resume narrative, and build calm poise under pressure with real mock rounds.",
    description:
      "Interviews decide opportunities in minutes. Our focused Interview Preparation coaching pairs structured response frameworks with candid, encouraging mock interviews so you articulate your strengths naturally and handle tough questions with grace.",
    duration: "8+ Hours / Crash & Full Track",
    format: "1-on-1 & Small Group Mocks",
    level: "Freshers & Experienced",
    image: "/images/interview-prep.jpg",
    imageAlt: "Supportive mock interview session across a warm oak desk in a calm studio",
    highlights: [
      "Confident answers to common, behavioral, and tricky HR questions",
      "Clear, persuasive structuring of responses and storytelling",
      "Resume walkthrough mastery and impactful self-introductions",
      "Interview etiquette, tone, posture, and professional presence",
      "Practical strategies to manage nerves, pressure, and follow-ups",
    ],
    outcome:
      "Face high-stakes interviews calmly, communicate your value convincingly, and dramatically improve your selection rate.",
    idealFor: ["Final-year students", "Airline & hospitality candidates", "Corporate job seekers", "Career returners"],
  },
  {
    slug: "leadership-skills",
    title: "Leadership Skills",
    shortTitle: "Leadership",
    category: "Career & Communication",
    eyebrow: "Executive Growth",
    headline: "Lead with Influence, Clarity & Composure",
    summary:
      "Develop sound decision-making, collaborative team management, conflict resolution, and strategic thinking to step confidently into leadership roles.",
    description:
      "Leadership is not about authority — it is about influence, clear judgment, and inspiring trust in others. Our program builds the practical mindset and interpersonal capabilities needed to guide teams, manage pressure, and earn respect.",
    duration: "5+ Hours / Executive Track",
    format: "Workshop & Coaching",
    level: "Emerging & Current Leaders",
    image: "/images/leadership-coaching.jpg",
    imageAlt: "Indian executive coach leading a poised leadership session around a modern conference table",
    highlights: [
      "Structured decision-making and calm problem-solving",
      "Team collaboration, delegation, and accountability",
      "Assertive, empathetic communication as a leader",
      "Practical conflict resolution and stakeholder management",
      "Strategic ownership and executive responsibility",
    ],
    outcome:
      "Step forward with quiet authority, take initiative naturally, and inspire teams in high-expectation workplaces.",
    idealFor: ["Working professionals", "Team leads & supervisors", "Entrepreneurs", "MBA aspirants"],
  },
  {
    slug: "group-discussion",
    title: "Group Discussion",
    shortTitle: "Group Discussion",
    category: "Career & Communication",
    eyebrow: "Vocal Confidence",
    headline: "Master the Art of Speaking in Groups",
    summary:
      "Eliminate group anxiety, structure crisp arguments on the spot, initiate discussions gracefully, and handle counter-points with diplomatic strength.",
    description:
      "Group discussions remain a decisive screening filter in campus placements, MBA admissions, and airline assessments. Through live simulated GD rounds, you learn how to enter smoothly, hold attention without shouting, and elevate the whole room.",
    duration: "5+ Hours / Practice Lab",
    format: "Live Simulated Rounds",
    level: "All Levels",
    image: "/images/orbit-speaking.jpg",
    imageAlt: "Young Indian professionals engaged in a lively group discussion around an oak table",
    highlights: [
      "How to open, guide, and summarize a group discussion",
      "Rapid structuring of clear, logical points under time limits",
      "Active listening and building meaningfully on peers' ideas",
      "Overcoming fear of interrupting or speaking in front of peers",
      "Handling disagreements and counter-arguments respectfully",
    ],
    outcome:
      "Stand out naturally in placement GDs, airline assessment days, and collaborative workplace meetings.",
    idealFor: ["Placement candidates", "Cabin crew aspirants", "MBA & competitive exam students"],
  },
  {
    slug: "grooming",
    title: "Grooming & Etiquette",
    shortTitle: "Grooming",
    category: "Aviation & Presence",
    eyebrow: "Personal Presentation",
    headline: "Refined Presence That Speaks Before You Do",
    summary:
      "Elevate personal hygiene, executive styling, posture, social etiquette, and authentic polish for interviews, hospitality, and daily life.",
    description:
      "First impressions are formed in seconds. Our hands-on Grooming & Etiquette program teaches practical, timeless presentation skills — from wardrobe selection and hair styling to graceful posture and refined dining/social etiquette.",
    duration: "5+ Hours / Practical Lab",
    format: "Hands-On Studio Workshop",
    level: "All Levels",
    image: "/images/orbit-grooming.jpg",
    imageAlt: "Poised Indian woman refining executive grooming in a sunlit studio",
    highlights: [
      "Personal hygiene, skincare basics & immaculate daily grooming",
      "Professional dressing sense, color harmony & uniform styling",
      "Graceful posture, walking poise & confident body language",
      "Corporate, interview, dining & social etiquette essentials",
      "Self-assurance in camera presence and in-person interactions",
    ],
    outcome:
      "Present yourself with understated elegance, discipline, and effortless professionalism in every setting.",
    idealFor: ["Cabin crew & hospitality aspirants", "Corporate professionals", "Young adults & homemakers"],
  },
  {
    slug: "soft-skill-training",
    title: "Soft Skills Training",
    shortTitle: "Soft Skills",
    category: "Career & Communication",
    eyebrow: "Workplace Mastery",
    headline: "Build the Human Skills Every Career Rewards",
    summary:
      "Strengthen emotional intelligence, time management, teamwork, workplace etiquette, and persuasive communication to thrive in modern teams.",
    description:
      "Technical knowledge may open the door, but soft skills determine how far you rise. Our training sharpens the everyday interpersonal habits, discipline, and emotional maturity employers value most across every industry.",
    duration: "5+ Hours / Modular Track",
    format: "Interactive Classroom",
    level: "All Levels",
    image: "/images/program-soft-skills.jpg",
    imageAlt: "Three young Indian professionals collaborating naturally on soft skills in a bright classroom",
    highlights: [
      "Effective verbal, written & non-verbal workplace communication",
      "Time management, prioritization & daily productivity habits",
      "Professional etiquette, email tone & workplace conduct",
      "Emotional intelligence, empathy & self-awareness",
      "Collaboration, adaptability & positive conflict handling",
    ],
    outcome:
      "Become the dependable, articulate, emotionally intelligent colleague every team wants to work with and promote.",
    idealFor: ["Fresh graduates", "Corporate employees", "Hospitality & customer-facing staff"],
  },
  {
    slug: "garbh-sanskar",
    title: "Garbh Sanskar",
    shortTitle: "Garbh Sanskar",
    category: "Holistic Wellness",
    eyebrow: "Maternal Wellness · PhD Led",
    headline: "Nurture a Calm Pregnancy & Positive Beginning",
    summary:
      "Guided by Dr. Nabanita Dey (PhD in Yoga & Meditation), blending gentle prenatal yoga, pranayama, mindfulness, and Ayurvedic nourishment for mother and baby.",
    description:
      "Garbh Sanskar honors the deep connection between a mother's physical comfort, emotional calm, and her baby's healthy development. Through gentle, trimester-aware yoga, mindful breathing, and guided meditation, we create a serene, supportive sanctuary throughout your pregnancy journey.",
    duration: "Trimester-Based / Ongoing",
    format: "Private & Small Group · Online & Pune",
    level: "Expectant Mothers",
    image: "/images/garbh-sanskar.jpg",
    imageAlt: "Expectant Indian mother practicing serene prenatal meditation in a sunlit ivory studio",
    featured: true,
    highlights: [
      "Safe, gentle prenatal yoga tailored for each stage of pregnancy",
      "Pranayama breathing techniques for calm energy & oxygen flow",
      "Guided meditation to deepen emotional bonding with your baby",
      "Relief from back discomfort, fatigue, stress & prenatal anxiety",
      "Mindset & Ayurvedic nutrition guidance from a certified practitioner",
    ],
    outcome:
      "Experience a calmer, stronger, more joyful pregnancy with emotional balance and gentle physical preparation for delivery.",
    idealFor: ["Expectant mothers (all trimesters)", "First-time parents", "Mothers seeking holistic calm"],
    sections: [
      {
        title: "Prenatal Yoga",
        points: [
          "Safe, gentle postures adapted for each trimester",
          "Improves flexibility, posture, and core support",
          "Eases back discomfort, swelling, and fatigue",
          "Prepares the body mindfully for a smoother delivery",
        ],
      },
      {
        title: "Pranayama & Breathwork",
        points: [
          "Deep, soothing breathing to dissolve daily stress",
          "Supports healthy oxygen flow for mother and baby",
          "Steadies emotional fluctuations and anxiety",
          "Cultivates mental clarity and restful sleep",
        ],
      },
      {
        title: "Meditation & Mindfulness",
        points: [
          "Guided visualization for inner calm and positivity",
          "Nurtures a warm emotional bond with your baby",
          "Releases fear, overwhelm, and negative thoughts",
          "Builds a serene, confident maternal mindset",
        ],
      },
    ],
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
    q: "What is included in the 45-Day Program (₹25,000)?",
    a: "50–60 hours across 7 modules — personality, grooming, spoken English, interview prep, leadership, GD, and soft skills — plus study material, mock interviews, and placement support.",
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
