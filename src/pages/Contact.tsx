import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: "(888) 632-9585",
      subdetails: "Available 24/7 for assistance",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: Mail,
      title: "Email",
      details: "buzzlightassist@gmail.com",
      subdetails: "Response within 24 hours",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: MapPin,
      title: "Office",
      details: "123 Tech Plaza",
      subdetails: "Silicon Valley, CA 94025",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      details: "Chat with us now",
      subdetails: "Average wait time: 2 mins",
      gradient: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4">
        {/* Disclosure */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="glass-card p-6">
            <p className="text-muted-foreground leading-relaxed">
              <strong>Important Disclosure:</strong> We are an independent third-party service assistance startup, launched in 2025, and are not affiliated with, endorsed by, or sponsored by any cable, internet, or streaming service provider.
            </p>
          </Card>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Need assistance with your cable, internet, or streaming services? Our independent support team is here to help.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card p-6 text-center hover:border-primary/50 transition-all group cursor-pointer">
                <div className={`mb-4 p-3 bg-gradient-to-br ${info.gradient} rounded-xl w-fit mx-auto group-hover:scale-110 transition-transform`}>
                  <info.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">{info.title}</h3>
                <p className="text-muted-foreground mb-1">{info.details}</p>
                <p className="text-sm text-muted-foreground">{info.subdetails}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Contact Form & Map */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <Card className="glass-card p-8">
              <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-background/50"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-background/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="(555) 123-4567"
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-background/50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="bg-background/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us more about your inquiry..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="bg-background/50 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Map & Additional Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {/* Map Placeholder */}
            <Card className="glass-card p-8 h-64 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20" />
              <div className="relative z-10 text-center">
                <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Our Location</h3>
                <p className="text-muted-foreground">123 Tech Plaza, Silicon Valley, CA 94025</p>
              </div>
            </Card>

            {/* Office Hours */}
            <Card className="glass-card p-8">
              <h3 className="text-2xl font-bold mb-6">Office Hours</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monday - Friday</span>
                  <span className="font-semibold">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saturday</span>
                  <span className="font-semibold">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday</span>
                  <span className="font-semibold">Closed</span>
                </div>
                <div className="pt-4 border-t border-border/50">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Customer Support</span>
                    <span className="font-semibold gradient-text">24/7 Available</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Emergency Support */}
            <Card className="glass-card p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/30">
              <h3 className="text-xl font-bold mb-4">Need Urgent Help?</h3>
              <p className="text-muted-foreground mb-4">
                For service outages or urgent technical issues, contact our emergency support line.
              </p>
              <a href="tel:8886329585" className="w-full">
                <Button className="w-full bg-gradient-to-r from-primary to-accent text-white">
                  <Phone className="w-4 h-4 mr-2" />
                  (888) 632-9585
                </Button>
              </a>
            </Card>
          </motion.div>
        </div>

        {/* Support Resources */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-24"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Support <span className="gradient-text">Resources</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Knowledge Base", desc: "Browse our comprehensive library of guides and tutorials", icon: "📚" },
              { title: "Video Tutorials", desc: "Step-by-step video guides for common tasks", icon: "🎥" },
              { title: "Community Forum", desc: "Connect with other users and share tips", icon: "💬" },
              { title: "Service Status", desc: "Check real-time network status and alerts", icon: "📊" },
              { title: "Account Portal", desc: "Manage your account and billing online", icon: "👤" },
              { title: "Mobile App", desc: "Control your network from anywhere", icon: "📱" }
            ].map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <Card className="glass-card p-6 hover:border-primary/50 transition-all cursor-pointer group h-full">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{resource.icon}</div>
                  <h3 className="text-lg font-bold mb-2 group-hover:gradient-text transition-all">{resource.title}</h3>
                  <p className="text-sm text-muted-foreground">{resource.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
