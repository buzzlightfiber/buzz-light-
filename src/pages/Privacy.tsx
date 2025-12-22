import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card } from "@/components/ui/card";
import { Shield, Lock, Eye, UserCheck, FileText, AlertCircle } from "lucide-react";

const Privacy = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const sections = [
    {
      icon: Shield,
      title: "Information We Collect",
      content: "We collect information that you provide directly to us, including your name, email address, phone number, and contact information when you request assistance. We do not collect or request provider account credentials, passwords, or sensitive account information."
    },
    {
      icon: Lock,
      title: "How We Use Your Information",
      content: "Your information is used to provide assistance services, communicate about your requests, and improve our support. We use it to respond to inquiries, provide guidance, and maintain records of our assistance interactions. We never share your information with third-party providers."
    },
    {
      icon: Eye,
      title: "Data Protection & Security",
      content: "We implement industry-standard security measures to protect your personal information. Our website uses HTTPS encryption, and we maintain strict access controls. We do not store provider credentials or sensitive account data."
    },
    {
      icon: UserCheck,
      title: "Your Privacy Rights",
      content: "You have the right to access, update, or delete your personal information. You can request removal of your data at any time. We respect your privacy and provide clear data handling practices without hidden collection."
    },
    {
      icon: FileText,
      title: "Cookies & Tracking",
      content: "We use minimal cookies and tracking technologies to enhance your browsing experience and analyze site traffic. You can control cookie settings through your browser. We do not use tracking for advertising or data sharing."
    },
    {
      icon: AlertCircle,
      title: "Policy Updates",
      content: "We may update this privacy policy periodically. We will notify you of significant changes via email or through our website. Continued use of our services constitutes acceptance of updates."
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-block p-4 glass-card rounded-2xl mb-6">
            <Shield className="w-12 h-12 text-primary mx-auto" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Privacy <span className="gradient-text">Policy</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
            Your privacy is important to us. This policy outlines how we collect, use, and protect your personal information when you use our assistance services.
          </p>
          <p className="text-sm text-muted-foreground">
            Last Updated: January 2025
          </p>
        </motion.div>

        {/* Sections */}
        <div ref={ref} className="space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card p-8 hover:border-primary/50 transition-all">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl">
                    <section.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-16"
        >
          <Card className="glass-card p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Questions About Our Privacy Policy?</h3>
            <p className="text-muted-foreground mb-6">
              If you have any questions or concerns about how we handle your data, please don't hesitate to contact us.
            </p>
            <a href="mailto:buzzlightassist@gmail.com" className="text-primary hover:text-accent transition-colors font-semibold">
              buzzlightassist@gmail.com
            </a>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Privacy;
