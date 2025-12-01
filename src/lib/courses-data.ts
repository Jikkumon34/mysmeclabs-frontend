// lib/courses-data.ts

export type Course = {
  slug: string;
  title: string;
  category: string;
  categoryColor: string; // Tailwind CSS color class
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  longDescription: string;
  image: string;
};

export const coursesData: Course[] = [
  {
    slug: "full-stack-web-development",
    title: "Full-Stack Web Development",
    category: "Web Development",
    categoryColor: "text-[hsl(var(--primary))] dark:text-[hsl(var(--primary-foreground))]",
    duration: "12 Weeks",
    level: "Advanced",
    description: "Master front-end and back-end technologies including HTML, CSS, JavaScript, React, and Node.js.",
    longDescription: "Dive deep into the world of web development. This course covers everything from building responsive user interfaces with React and Tailwind CSS to creating robust server-side applications with Node.js, Express, and databases like PostgreSQL. You'll work on real-world projects to build a portfolio that stands out.",
    image: "https://placehold.co/600x400/3b82f6/white?text=Full-Stack",
  },
  {
    slug: "python-programming",
    title: "Python Programming",
    category: "Programming",
    categoryColor: "text-fuchsia-600 dark:text-fuchsia-400",
    duration: "8 Weeks",
    level: "Beginner",
    description: "A versatile course covering web development with Django, data analysis with Pandas, and automation.",
    longDescription: "Start your programming journey with Python, one of the most versatile and in-demand languages. This beginner-friendly course will guide you through the fundamentals of programming, object-oriented principles, and popular libraries for web development (Django), data science (Pandas & NumPy), and automation.",
    image: "https://placehold.co/600x400/8b5cf6/white?text=Python",
  },
  {
    slug: "data-science-and-ai",
    title: "Data Science & AI",
    category: "Data & AI",
    categoryColor: "text-pink-600 dark:text-pink-400",
    duration: "16 Weeks",
    level: "Intermediate",
    description: "Explore machine learning models, AI algorithms, and data visualization tools like TensorFlow.",
    longDescription: "Unleash the power of data. This course covers statistical analysis, data visualization, machine learning algorithms, and deep learning concepts. You will get hands-on experience with tools like TensorFlow, Scikit-learn, and Tableau to solve complex problems and build intelligent systems.",
    image: "https://placehold.co/600x400/ec4899/white?text=Data+Science",
  },
  {
    slug: "cybersecurity-essentials",
    title: "Cybersecurity Essentials",
    category: "Security",
    categoryColor: "text-emerald-600 dark:text-emerald-400",
    duration: "10 Weeks",
    level: "Intermediate",
    description: "Learn to defend networks and data with ethical hacking, penetration testing, and security protocols.",
    longDescription: "Become a digital defender in our Cybersecurity Essentials course. You'll learn the principles of network security, cryptography, ethical hacking, and risk management. Protect systems from cyber threats through hands-on labs and real-world simulations.",
    image: "https://placehold.co/600x400/10b981/white?text=Cybersecurity",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    category: "Mobile",
    categoryColor: "text-orange-600 dark:text-orange-400",
    duration: "12 Weeks",
    level: "Intermediate",
    description: "Build beautiful, cross-platform mobile applications for both Android and iOS using Flutter.",
    longDescription: "Create stunning mobile experiences for millions of users. This course focuses on building cross-platform apps with Flutter and Dart. You'll learn to manage state, work with APIs, and publish your applications to both the Google Play Store and Apple App Store.",
    image: "https://placehold.co/600x400/f97316/white?text=Mobile+Apps",
  },
  {
    slug: "cloud-computing",
    title: "Cloud Computing",
    category: "Infrastructure",
    categoryColor: "text-sky-600 dark:text-sky-400",
    duration: "8 Weeks",
    level: "Advanced",
    description: "Gain expertise in cloud platforms like AWS and Azure. Learn to deploy, manage, and scale applications.",
    longDescription: "Master the cloud with our course on AWS and Azure. Learn to design and deploy scalable, highly available, and fault-tolerant systems. Topics include virtual machines, serverless computing, containerization with Docker and Kubernetes, and infrastructure as code.",
    image: "https://placehold.co/600x400/0ea5e9/white?text=Cloud",
  },
];