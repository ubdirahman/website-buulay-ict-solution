import { useState } from "react";
import { Facebook, Twitter, Instagram, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import buulyict from "@/assets/buulyict.jpeg";

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Waad ku mahadsan tahay! Email-kaaga waa la diiwaangeliyay.");
      setEmail("");
    }
  };

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <img src={buulyict} alt="Logo" className="h-10 w-10 rounded-full object-cover" />
              <span>Buulay<span className="text-secondary">ICT</span></span>
            </h3>
            <p className="text-background/60 text-sm leading-relaxed">
              Tiknoolajiyad Ka Dhig Ganacsigaaga Mid Casri Ah.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold mb-4">Linkiyaal Degdeg ah</h4>
            <ul className="space-y-2 text-sm text-background/60">
              <li><a href="#about" className="hover:text-secondary transition-colors">Annaga</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Adeegyada</a></li>
              <li><a href="#portfolio" className="hover:text-secondary transition-colors">Mashruucyada</a></li>
              
              <li><a href="#contact" className="hover:text-secondary transition-colors">La Xiriir</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">La Xiriir</h4>
            <ul className="space-y-2 text-sm text-background/60">
              <li>📞 +252 61 3201086</li>
              <li>✉️ info@buulayict.com</li>
              <li>📍 Bulaburte, Somalia</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Wargeyskeena</h4>
            <p className="text-sm text-background/60 mb-3">
              Ku biir liiskeena si aad u hesho warbixinnada cusub.
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <Input
                type="email"
                placeholder="Email-kaaga"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                maxLength={255}
                className="bg-background/10 border-background/20 text-background placeholder:text-background/40"
              />
              <Button
                type="submit"
                size="icon"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shrink-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/50">
            © {new Date().getFullYear()} Buulay ICT. Dhammaan xuquuqda way
            xifdigan yihiin.
          </p>
          <div className="flex gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-9 h-9 rounded-full bg-background/10 hover:bg-secondary flex items-center justify-center transition-colors duration-300"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
