import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Mail, Phone, Instagram, Youtube, Linkedin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

const Contact: React.FC = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  // Vite env vars (must start with VITE_). Ensure .env exists and dev server restarted.
  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

  // Init EmailJS once with public key (recommended).
  useEffect(() => {
    if (!PUBLIC_KEY) {
      console.warn("[EmailJS] VITE_EMAILJS_PUBLIC_KEY is not set.");
      return;
    }
    try {
      emailjs.init(PUBLIC_KEY);
      if (import.meta.env.DEV) {
        console.info("[EmailJS] initialized with public key (dev).");
      }
    } catch (err) {
      console.error("[EmailJS] init error:", err);
    }
  }, [PUBLIC_KEY]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID) {
      toast({
        title: "Configuration missing",
        description:
          "Email sending is not configured. Make sure SERVICE_ID and TEMPLATE_ID are set in your .env and restart the dev server.",
        variant: "destructive",
      });
      // helpful console output for dev
      if (import.meta.env.DEV) {
        console.error("Missing EmailJS env:", { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY });
      }
      return;
    }

    setLoading(true);

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      whatsapp: formData.whatsapp || "(no whatsapp)",
      message: formData.message,
    };

    try {
      // If emailjs.init was called, you can call send without passing the public key
      const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
      // response may contain status/text - log in dev
      if (import.meta.env.DEV) console.info("[EmailJS] response:", response);

      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out! I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", whatsapp: "", message: "" });
    } catch (error) {
      // Extract friendly info but log full object in dev
      let shortMsg = "Something went wrong. Please try again later.";
      try {
        // error shape can vary; many times it has `status` and `text`
        const anyErr = error as any;
        if (anyErr && anyErr.text) {
          shortMsg = anyErr.text;
        } else if (anyErr && anyErr.status) {
          shortMsg = `Request failed (${anyErr.status})`;
        } else if (error instanceof Error) {
          shortMsg = error.message;
        }
      } catch (_) { /* ignore */ }

      toast({
        title: "Error",
        description: shortMsg,
        variant: "destructive",
      });

      if (import.meta.env.DEV) {
        console.error("[EmailJS] send error:", error);
        console.info(
          "Check Network tab for the POST to https://api.emailjs.com/api/v1.0/email/send and the response body/status"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const socialLinks = [
    { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/_promo_snap_?igsh=ZG5qNjBxZWF1bzlq&utm_source=qr", color: "hover:text-pink-500" },
    { icon: Youtube, label: "YouTube", href: "https://youtube.com/@d-mashup1691?si=bf28uS14KQQbn5nd", color: "hover:text-red-500" },
    // { icon: Linkedin, label: "LinkedIn", href: "#", color: "hover:text-blue-500" },
  ];

  return (
    <section id="contact" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Let's <span className="text-primary">Connect</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to bring your vision to life? Get in touch and let's create something amazing together
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="p-8 bg-background border-border animate-fade-in">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  type="text"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-card border-border focus:border-primary"
                  required
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Your Email *"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-card border-border focus:border-primary"
                  required
                />
              </div>
              <div>
                <Input
                  type="text"
                  placeholder="whatsapp"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="bg-card border-border focus:border-primary"
                />
              </div>
              <div>
                <Textarea
                  placeholder="Your Message *"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-card border-border focus:border-primary min-h-[150px]"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                size="lg"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
                {!loading && <Send className="ml-2" size={18} />}
              </Button>
            </form>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8 animate-fade-in" style={{ animationDelay: "200ms" }}>
            <Card className="p-6 bg-background border-border hover:border-primary transition-colors">
              <div className="flex items-start">
                <div className="bg-primary/10 p-3 rounded-lg mr-4">
                  <Mail className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Email</h3>
                  <a href="mailto:dariousdarious38@gmail.com" className="text-muted-foreground">dariousdarious38@gmail.com</a>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-background border-border hover:border-primary transition-colors">
              <div className="flex items-start">
                <div className="bg-primary/10 p-3 rounded-lg mr-4">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Phone</h3>
                  <a href="tel:+919360879428" className="text-muted-foreground">
                    +91 9360879428
                  </a>
                </div>
              </div>
            </Card>

            <div>
              <h3 className="text-xl font-bold mb-4">Follow Me</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`bg-background border border-border p-4 rounded-lg hover:border-primary transition-all duration-300 ${social.color}`}
                    aria-label={social.label}
                  >
                    <social.icon size={24} />
                  </a>
                ))}
              </div>
            </div>

            <Card className="p-6 bg-gradient-to-br from-primary/10 to-transparent border-primary/30">
              <h3 className="text-xl font-bold mb-2">Quick Response</h3>
              <p className="text-muted-foreground">
                I typically respond within 24 hours. For urgent inquiries, please mention it in your message.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
