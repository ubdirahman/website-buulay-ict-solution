import { useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

const contactInfo = [
  { icon: Phone, label: "+252 61 3201086", href: "tel:+252613201086" },
  { icon: Mail, label: "info@buulayict.com", href: "mailto:info@buulayict.com" },
  { icon: MapPin, label: "bulaburte, Somalia", href: "#" },
];

const ContactSection = () => {
  const form = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.current) {
      // HALKAN KU QOR XOGTAADA EMAILJS
      const serviceID = "service_m17gqdi";
      const templateID = "template_v054ijt";
      const publicKey = "wW3HRvkL75qIJJSq1";

      const formData = new FormData(form.current);
      const whatsappNumber = formData.get("whatsapp") as string;
      // Nadiifi lambarka si looga saaro wixii aan ahayn nambar iyo calaamadda +
      const sanitizedWhatsapp = whatsappNumber.replace(/[^0-9+]/g, "");
      const whatsappLink = `https://wa.me/${sanitizedWhatsapp}`;

      const templateParams = {
        name: formData.get("name"),
        email: formData.get("email"),
        // Halkan waxaan ku diraynaa link HTML ah oo la riixi karo
        whatsapp: `<a href="${whatsappLink}">${whatsappNumber}</a>`,
        subject: formData.get("subject"),
        message: formData.get("message"),
      };

      emailjs.send(serviceID, templateID, templateParams, publicKey).then(
        () => {
          toast.success("Waad ku mahadsan tahay! Waan kula soo xiriiri doonnaa dhowaan.");
          (e.target as HTMLFormElement).reset();
        },
        (error) => {
          console.log("FAILED...", error.text);
          toast.error("Cillad ayaa dhacday, fadlan isku day mar kale.");
        }
      );
    }
  };

  return (
    <section id="contact" className="py-20 bg-section">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Nala <span className="text-gradient-primary">Xiriir</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Waxaan diyaar u nahay in aan kaa caawino. Nala soo xiriir
            maanta!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Xogta Xiriirka
            </h3>
            <div className="space-y-6">
              {contactInfo.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 group-hover:bg-primary flex items-center justify-center transition-colors duration-300">
                    <c.icon className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <span className="text-sm font-medium">{c.label}</span>
                </a>
              ))}
            </div>

            {/* Google Map */}
            <div className="mt-8 rounded-xl overflow-hidden h-64 border border-border bg-muted">
              <iframe
                title="Location Map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                src="https://maps.google.com/maps?q=Bulaburte,%20Somalia&t=&z=14&ie=UTF8&iwloc=&output=embed"
                allowFullScreen
              />
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            ref={form}
            onSubmit={handleSubmit}
            className="bg-card rounded-xl p-8 border border-border space-y-4"
          >
            <Input
              name="name"
              placeholder="Magacaaga"
              required
              maxLength={100}
              className="bg-background"
            />
            <Input
              name="email"
              type="email"
              placeholder="Email-kaaga"
              required
              maxLength={255}
              className="bg-background"
            />
            <Input
              name="whatsapp"
              type="tel"
              placeholder="WhatsApp Number-kaaga"
              required
              maxLength={20}
              className="bg-background"
            />
            <Input
              name="subject"
              placeholder="Mawduuca"
              required
              maxLength={200}
              className="bg-background"
            />
            <Textarea
              name="message"
              placeholder="Farriintaada..."
              rows={5}
              required
              maxLength={1000}
              className="bg-background"
            />
            <Button type="submit" className="w-full">
              <Send className="mr-2 h-4 w-4" /> Dir Farriinta
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
