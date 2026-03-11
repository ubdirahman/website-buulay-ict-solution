import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-hero opacity-80" />

      {/* Floating shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full border border-primary/30 floating-shape" />
      <div className="absolute bottom-32 right-20 w-32 h-32 rounded-lg border border-secondary/20 floating-shape-delayed rotate-45" />
      <div className="absolute top-1/3 right-1/4 w-16 h-16 rounded-full bg-accent/10 floating-shape" />

      <div className="container relative z-10 px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight max-w-4xl mx-auto"
        >
          Buulay ICT –{" "}
          <span className="text-gradient-accent">
            Tiknoolajiyad Ka Dhig Ganacsigaaga Mid Casri Ah
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 text-lg md:text-xl text-primary-foreground/70 max-w-2xl mx-auto"
        >
          Waxaan ku siinaa xalka tiknoolajiyada ee casriga ah si aad ugu
          guuleyso suuqa dijitaalka ah.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8"
        >
          <Button
            size="lg"
            asChild
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base px-8 py-6 rounded-full shadow-lg"
          >
            <a href="#contact">
              La Xiriir Na Maanta! <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
