import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowRight, Code2, Globe, Smartphone, ShieldCheck, Monitor, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";

import buulyict from "@/assets/buulyict.jpeg";
import portfolioBanking from "@/assets/portfolio-banking.jpg";
import portfolioSchool from "@/assets/portfolio-school.jpg";
import portfolioHospital from "@/assets/portfolio-hospital.jpg";
import portfolioPos from "@/assets/portfolio-pos.jpg";
import portfolioSecurity from "@/assets/portfolio-security.jpg";

const categories = ["All", "Web", "Mobile", "Software", "Security"];

const projects = [
  {
    title: "E-Commerce Platform",
    desc: "Full-stack online shopping platform with payment integration, inventory management, and analytics dashboard.",
    category: "Web",
    image: buulyict,
    icon: Globe,
    tech: ["React", "Node.js", "PostgreSQL"],
  },
  {
    title: "Mobile Banking App",
    desc: "Secure fintech mobile application with money transfers, bill payments, and real-time transaction tracking.",
    category: "Mobile",
    image: portfolioBanking,
    icon: Smartphone,
    tech: ["React Native", "Firebase", "Stripe"],
  },
  {
    title: "School Management System",
    desc: "Complete education management solution with student records, attendance tracking, and grade management.",
    category: "Software",
    image: portfolioSchool,
    icon: Monitor,
    tech: ["React", "Python", "MySQL"],
  },
  {
    title: "Hospital ERP System",
    desc: "Healthcare management platform handling patient records, appointment scheduling, and billing.",
    category: "Software",
    image: portfolioHospital,
    icon: Code2,
    tech: ["Angular", ".NET", "SQL Server"],
  },
  {
    title: "Restaurant POS System",
    desc: "Touch-friendly point-of-sale system with order management, kitchen display, and sales reporting.",
    category: "Web",
    image: portfolioPos,
    icon: UtensilsCrossed,
    tech: ["Vue.js", "Node.js", "MongoDB"],
  },
  {
    title: "Cyber Security Dashboard",
    desc: "Real-time network monitoring and threat detection platform with automated incident response.",
    category: "Security",
    image: portfolioSecurity,
    icon: ShieldCheck,
    tech: ["React", "Python", "ElasticSearch"],
  },
];

const PortfolioSection = () => {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="py-24 bg-section overflow-hidden">
      <div className="container px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Work
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Featured{" "}
            <span className="text-gradient-primary">Projects</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Mashruucyo aan horey u dhisnay oo muujinaya khibradeena iyo
            tayada shaqadeena.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-card text-muted-foreground hover:text-foreground border border-border hover:border-primary/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
                className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-500"
                style={{ boxShadow: "var(--card-shadow)" }}
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 60px -12px hsl(216 98% 52% / 0.2)",
                }}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <motion.img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6 }}
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end justify-between p-5">
                    <div className="flex gap-2">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-2.5 py-1 rounded-full bg-primary-foreground/20 backdrop-blur-sm text-primary-foreground font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <motion.div
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1.1 }}
                      className="w-10 h-10 rounded-full bg-primary flex items-center justify-center cursor-pointer"
                    >
                      <ExternalLink className="h-4 w-4 text-primary-foreground" />
                    </motion.div>
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="text-xs px-3 py-1 rounded-full bg-primary/90 text-primary-foreground font-medium backdrop-blur-sm">
                      {p.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                      <p.icon className="h-4 w-4 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors duration-300">
                      {p.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {p.desc}
                  </p>
                  <div className="flex items-center text-primary text-sm font-medium cursor-pointer group/link">
                    <span className="group-hover/link:mr-2 transition-all duration-300">
                      View Project
                    </span>
                    <ArrowRight className="h-4 w-4 group-hover/link:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-14"
        >
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            View All Projects <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
