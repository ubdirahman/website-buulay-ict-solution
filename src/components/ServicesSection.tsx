import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Smartphone,
  HeadphonesIcon,
  ShieldCheck,
  Palette,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Software Development",
    desc: "Barnaamijyo casri ah oo loogu talagalay ganacsigaaga.",
  },
  {
    icon: Globe,
    title: "Website Development",
    desc: "Websiteyaal qurux badan oo responsive ah.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Apps iOS iyo Android oo la isticmaali karo.",
  },
  {
    icon: HeadphonesIcon,
    title: "IT Support",
    desc: "Taageero teknikaal ah oo joogto ah.",
  },
  {
    icon: ShieldCheck,
    title: "Cyber Security",
    desc: "Badbaadinta xogta iyo nidaamkaaga.",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    desc: "Naqshadeyn casri ah oo soo jiidaneysa.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Adeegyadeena{" "}
            <span className="text-gradient-primary">Services</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Waxaan bixinaa adeegyo kala duwan oo tiknoolajiyad ah.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card rounded-xl p-8 card-elevated border border-border hover:border-primary/40"
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 group-hover:bg-primary flex items-center justify-center mb-5 transition-colors duration-300">
                <s.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">
                {s.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
