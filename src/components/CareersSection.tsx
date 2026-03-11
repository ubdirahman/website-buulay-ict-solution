import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const jobs = [
  { title: "Senior Frontend Developer", location: "Bulaburte", type: "Full-time" },
  { title: "Mobile App Developer", location: "Remote", type: "Full-time" },
  { title: "UI/UX Designer", location: "Bulaburte", type: "Contract" },
  { title: "IT Support Specialist", location: "Hargeisa", type: "Full-time" },
];

const CareersSection = () => {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success("Codsigaaga waa la diray! Waan kula soo xiriiri doonnaa.");
    setSelectedJob(null);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="careers" className="py-20">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Shaqooyinka{" "}
            <span className="text-gradient-primary">Bannaan</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Ku biir kooxdeena oo noqo qayb ka mid ah mustaqbalka
            tiknoolajiyada.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Job listings */}
          <div className="space-y-4">
            {jobs.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`bg-card rounded-xl p-6 border cursor-pointer transition-all duration-300 ${
                  selectedJob === job.title
                    ? "border-primary shadow-lg"
                    : "border-border hover:border-primary/40"
                }`}
                onClick={() => setSelectedJob(job.title)}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-card-foreground">
                      {job.title}
                    </h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" /> {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" /> {job.type}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedJob(job.title);
                    }}
                  >
                    Apply
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Application form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-xl p-8 border border-border"
          >
            <h3 className="text-xl font-semibold text-card-foreground mb-6">
              {selectedJob
                ? `Codso: ${selectedJob}`
                : "Dooro shaqo oo codso"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                placeholder="Magacaaga"
                required
                maxLength={100}
                className="bg-background"
              />
              <Input
                type="email"
                placeholder="Email-kaaga"
                required
                maxLength={255}
                className="bg-background"
              />
              <Input
                type="tel"
                placeholder="Telefoonkaaga"
                required
                maxLength={20}
                className="bg-background"
              />
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  CV-gaaga (PDF)
                </label>
                <Input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="bg-background"
                />
              </div>
              <Textarea
                placeholder="Faahfaahin dheeraad ah..."
                rows={3}
                maxLength={1000}
                className="bg-background"
              />
              <Button
                type="submit"
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
                disabled={!selectedJob}
              >
                <Send className="mr-2 h-4 w-4" /> Dir Codsiga
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CareersSection;
