import React from "react";
import { Button } from "./components/Button";
import { Card } from "./components/Card";
import { Badge } from "./components/Badge";
import WoodenPanel from "./components/WoodenPanel";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProjectSlideshow from "./components/ProjectSlideshow";
import { getSortedPostsData } from "@/lib/blog";
import Link from "next/link";
import * as motion from "framer-motion/client";
import { Variants } from "framer-motion";

// Animation Variants
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      type: "spring",
      stiffness: 100,
      damping: 20
    }
  }
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

export default function Home() {
  const features = [
    { title: "Web Apps", icon: "🌐", details: "Responsive, high-performance web applications using modern frameworks." },
    { title: "Backend Systems", icon: "⚙️", details: "Robust, scalable API design and database management." },
    { title: "Mobile UI", icon: "📱", details: "Crafting beautiful cross-platform mobile experiences." },
    { title: "Optimization", icon: "⚡", details: "Performance tuning and efficient code implementation." },
  ];

  const skills = [
    { name: "Frontend", tools: ["Next.js", "React", "Tailwind", "Framer"] },
    { name: "Backend", tools: ["Node.js", "NestJS", "Go", ".NET", "MySQL"] },
    { name: "Mobile", tools: ["React Native", "Flutter"] },
    { name: "DevOps", tools: ["Docker", "Git", "Terminal"] }
  ];

  const journeys = [
    "2021 Started Computer Science at Chulalongkorn",
    "2022 Deep dive into Web Development",
    "2023 Started exploring Mobile Apps and Backend architecture",
    "2024 Intern at Appsynth as Full-Stack Engineer"
  ];

  const experiences = [
    {
      title: "Backend Developer - FlashBack",
      subtitle: "Flashcard Web Application",
      link: "https://github.com/pattanunNP/FlashCardBackend",
      images: [
        "/flashback/1.webp",
        "/flashback/2.webp",
        "/flashback/3.webp",
        "/flashback/4.webp"
      ],
      bullets: [
        "Developed the application using Next.js, NestJS, and MongoDB.",
        "Designed the app's database structure.",
        "Implemented CRUD operations in TypeScript."
      ],
      tags: ["Next.js", "NestJS", "MongoDB", "TypeScript"]
    },
    {
      title: "Project Manager - Algorithm Arena Gym",
      subtitle: "Gym Management Web Application",
      link: "https://github.com/algorithm-arena-gym/algorithm-arena-gym-back-end",
      images: [
        "/algorithm-arena-gym/1.webp",
        "/algorithm-arena-gym/2.webp",
        "/algorithm-arena-gym/3.webp",
        "/algorithm-arena-gym/4.webp",
        "/algorithm-arena-gym/5.webp",
        "/algorithm-arena-gym/6.webp"
      ],
      bullets: [
        "Oversaw the entire development lifecycle.",
        "Handled backend development using NestJS and MySQL.",
        "Led frontend development with Next.js and Tailwind CSS."
      ],
      tags: ["NestJS", "MySQL", "Next.js", "Tailwind CSS", "Project Management"]
    },
    {
      title: "Backend Developer - Rubpeunkawmai",
      subtitle: "University Event for Freshmen",
      link: "https://github.com/isd-sgcu/rpkm66-backend",
      images: ["/rpkm/1.webp"],
      bullets: [
        "Developed a web application supporting over 40,000 users.",
        "Implemented features: user registration, login, and e-ticketing."
      ],
      tags: ["Backend", "High Traffic", "Auth"]
    },
    {
      title: "Backend Developer - ToDoList",
      subtitle: "API for Web App and Mobile App",
      link: "https://github.com/IntroMobileComputerProject/todo-api",
      images: [],
      bullets: [
        "Engineered backend services using .NET Core API with C#.",
        "Established a connection to MariaDB for database management.",
        "Introduced JWT authentication for user activities.",
        "Ensured data integrity and security with MariaDB."
      ],
      tags: [".NET Core", "C#", "MariaDB", "JWT"]
    },
    {
      title: "Full-Stack Engineer Intern - Appsynth",
      subtitle: "May 2024 - December 2024",
      link: null,
      images: ["/pointhub/1.webp"],
      bullets: [
        "Built engagement app ecosystem with Next.js and Go.",
        "Features include event tracking, point redemption, and kudos."
      ],
      tags: ["Next.js", "Go", "Clean Architecture"]
    },
    {
      title: "Mobile App Developer - Jobs.ocsc",
      subtitle: "Job search mobile app",
      link: null,
      images: [
        "/jobs/1.webp",
        "/jobs/2.webp",
        "/jobs/3.webp",
        "/jobs/4.webp"
      ],
      bullets: [
        "Developed a job search mobile app using React Native (TypeScript).",
        "Implemented features such as personal information submission, job matching, and press release retrieval.",
        "Integrated JWT authentication and Thai login support.",
        "Enabled users to pin and unpin jobs and press releases."
      ],
      tags: ["React Native", "TypeScript", "Mobile"]
    }
  ];

  const contactLinks = [
    { name: "GITHUB", icon: "🐙", url: "https://github.com/akkatung159", user: "/akkatung159" },
    { name: "LINKEDIN", icon: "💼", url: "https://www.linkedin.com/in/ekkrit-kanchanasiri", user: "/in/ekkrit-kanchanasiri" },
    { name: "EMAIL", icon: "📫", url: "mailto:ekkrit.k@gmail.com", user: "ekkrit.k@gmail.com" },
    { name: "DISCORD", icon: "🎮", url: "#", user: "Katung#0000" },
  ];

  const recentPosts = getSortedPostsData().slice(0, 2);

  return (
    <div className="flex flex-col gap-24 font-sans py-8">
      {/* Hero Section */}
      <HeroSection fadeUp={fadeUp} />

      {/* Features Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.2 }}
        variants={staggerContainer}
        className="space-y-8"
      >
        <motion.h2 variants={fadeUp} className="text-2xl font-pixel text-primary text-center uppercase tracking-widest text-shadow-pixel">General Skills</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, idx) => (
            <motion.div key={idx} variants={fadeUp}>
              <Card className="hover:border-primary transition-all cursor-default h-full group">
                <div className="flex items-start gap-4">
                  <span className="text-3xl group-hover:scale-110 transition-transform">{feature.icon}</span>
                  <div>
                    <h3 className="font-bold text-lg text-text-primary mb-2 font-pixel">{feature.title}</h3>
                    <p className="text-text-muted leading-relaxed">{feature.details}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <div className="flex justify-center">
        <span className="text-text-muted font-pixel opacity-50">──── 🌾 ────</span>
      </div>

      {/* About Section */}
      <AboutSection fadeUp={fadeUp} skills={skills} journeys={journeys} />

      <div className="flex justify-center">
        <span className="text-text-muted font-pixel opacity-50">──── 🔨 ────</span>
      </div>

      {/* Projects Section */}
      <motion.section 
        id="projects"
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.2, margin: "-100px" }}
        variants={staggerContainer}
        className="flex flex-col gap-12 scroll-mt-24"
      >
        <motion.div variants={fadeUp} className="flex flex-col gap-4">
          <h1 className="text-4xl font-pixel text-primary text-shadow-pixel">Worklog 📑</h1>
          <p className="text-text-muted text-lg">A catalog of my professional journey and creations.</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8">
          {experiences.map((exp, idx) => (
            <motion.div key={idx} variants={fadeUp} whileHover={{ scale: 1.01 }}>
              <Card className="flex flex-col md:flex-row gap-6 hover:border-primary transition-all overflow-hidden group">
                <ProjectSlideshow images={exp.images} title={exp.title} />
                
                <div className="flex-1 flex flex-col gap-4 p-4 md:p-0">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div>
                      <h2 className="font-bold text-xl text-text-primary font-pixel leading-relaxed">{exp.title}</h2>
                      <h3 className="text-primary mt-1 font-bold">{exp.subtitle}</h3>
                    </div>
                    {exp.link && (
                      <a href={exp.link} target="_blank" rel="noopener noreferrer" className="shrink-0">
                        <Button variant="secondary" className="text-[10px] font-pixel px-4 tracking-tighter shadow-md">
                          GITHUB LINK
                        </Button>
                      </a>
                    )}
                  </div>
                  
                  <ul className="list-disc list-inside space-y-2 text-text-muted ml-2 text-sm leading-loose">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-4 mt-auto border-t-[3px] border-border/50">
                    {exp.tags.map(tag => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.1 }}
        variants={fadeUp}
        className="flex flex-col gap-12 scroll-mt-24"
      >
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-pixel text-primary text-shadow-pixel">Journal Entries 📖</h1>
          <p className="text-text-muted text-lg">My latest thoughts from the digital farm.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {recentPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <WoodenPanel className="h-full hover:-translate-y-1 transition-transform cursor-pointer">
                <div className="space-y-4">
                  <span className="text-xs font-pixel text-text-muted opacity-70">
                    {post.date}
                  </span>
                  <h2 className="text-lg font-bold font-pixel text-primary truncate">{post.title}</h2>
                  <p className="text-text-primary text-sm line-clamp-2">
                    {post.description}
                  </p>
                </div>
              </WoodenPanel>
            </Link>
          ))}
        </div>
        
        <div className="text-center">
          <Link href="/blog">
            <Button variant="secondary" className="font-pixel text-[10px]">VIEW ALL ENTRIES</Button>
          </Link>
        </div>
      </motion.section>

      <div className="flex justify-center">
        <span className="text-text-muted font-pixel opacity-50">──── ✉️ ────</span>
      </div>

      <motion.section 
        id="contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.1 }}
        variants={fadeUp}
        className="flex flex-col items-center gap-12 scroll-mt-24 pb-24"
      >
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-pixel text-primary text-shadow-pixel">Send a Letter ✉️</h1>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            My mailbox is always open for new opportunities or just a friendly chat!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl">
          {contactLinks.map((link, idx) => (
            <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" className="block outline-none group w-full">
              <Card className="flex items-center gap-4 group-hover:-translate-y-1 group-hover:border-primary transition-all cursor-pointer h-full">
                <span className="text-3xl shrink-0 group-hover:scale-110 transition-transform">{link.icon}</span>
                <div className="overflow-hidden">
                  <h3 className="font-bold text-text-primary font-pixel text-xs">{link.name}</h3>
                  <p className="text-text-muted text-[10px] mt-1 truncate">{link.user}</p>
                </div>
              </Card>
            </a>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
