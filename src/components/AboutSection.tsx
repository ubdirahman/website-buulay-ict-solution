import { motion } from "framer-motion";
import { Target, Eye, Award } from "lucide-react";

const cards = [
  {
    icon: Target,
    title: "Hadafkeena",
    desc: "Waxaan ku dadaalnaa in aan bixino xalal tiknoolajiyad oo casri ah oo ka caawinaya ganacsiyada in ay koraan.",
  },
  {
    icon: Eye,
    title: "Aragtideena",
    desc: "Waxaan rabnaa in aan noqono shirkadda tiknoolajiyada ee ugu horreeysa ee Soomaaliya iyo Bariga Afrika.",
  },
  {
    icon: Award,
    title: "Qiyamkeena",
    desc: "Tayada, daacadnimada, iyo hal-abuurka ayaa ah saldhigga shaqadeena.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-section">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Annaga <span className="text-gradient-primary">Buulay ICT</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Buulay ICT waa shirkad tiknoolajiyad oo bixisa xalal software,
            websites, apps, iyo adeegyo kale oo IT ah oo ku habboon
            ganacsiyada casriga ah.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-card rounded-xl p-8 card-elevated text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <c.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">
                {c.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {c.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
