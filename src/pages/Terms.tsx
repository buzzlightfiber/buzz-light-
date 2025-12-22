import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card } from "@/components/ui/card";
import { FileText, Users, AlertTriangle, Scale, Ban, ShieldCheck } from "lucide-react";

const Terms = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const terms = [
    {
      icon: FileText,
      title: "Service Agreement",
      content: "By using Buzz Light Assist services, you agree to these terms and conditions. Your use of our assistance services constitutes acceptance of this agreement. We provide guidance and support for cable, internet, and streaming services."
    },
    {
      icon: Users,
      title: "Account Responsibilities",
      content: "You are responsible for maintaining the confidentiality of your account credentials with us. You must provide accurate contact information. You agree to promptly notify us of any concerns regarding our assistance services."
    },
    {
      icon: Scale,
      title: "Acceptable Use Policy",
      content: "Our assistance services must be used lawfully and responsibly. We provide guidance only and are not responsible for actions taken by customers or outcomes with third-party providers."
    },
    {
      icon: AlertTriangle,
      title: "Service Limitations",
      content: "We provide assistance and guidance only. We do not guarantee results, service availability, or resolution of issues. Our assistance is informational and does not constitute professional advice or warranties."
    },
    {
      icon: ShieldCheck,
      title: "Privacy & Data Usage",
      content: "Your privacy is protected under our Privacy Policy. We collect minimal data necessary for providing assistance. We do not request or store provider account credentials or sensitive information."
    },
    {
      icon: Ban,
      title: "Termination & Cancellation",
      content: "Either party may terminate assistance services with proper notice. You may cancel at any time by contacting support. We may terminate services for policy violations. Refunds are subject to our Refund Policy."
    },
  ];

  const additionalTerms = [
    {
      title: "Billing & Payments",
      content: "Assistance service fees are billed as agreed upon. Payments are processed securely. All fees are subject to applicable taxes. Service fees are separate from provider charges."
    },
    {
      title: "Assistance Scope",
      content: "We provide guidance and support only. We do not provide actual services, repairs, or direct access to provider systems. Our assistance is informational in nature."
    },
    {
      title: "Dispute Resolution",
      content: "Disputes should first be addressed through our support team. Unresolved issues may be escalated. This agreement is governed by applicable state and federal laws."
    },
    {
      title: "Modifications",
      content: "We reserve the right to modify these terms with notice. Continued use after changes constitutes acceptance. Changes will be communicated via email or website."
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Disclosure */}
        <div className="mb-16">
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
          <div className="inline-block p-4 glass-card rounded-2xl mb-6">
            <Scale className="w-12 h-12 text-primary mx-auto" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Terms & <span className="gradient-text">Conditions</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
            Please read these terms carefully before using our assistance services. These terms govern your use of Buzz Light Assist services.
          </p>
          <p className="text-sm text-muted-foreground">
            Last Updated: January 2025
          </p>
        </motion.div>

        {/* Main Terms */}
        <div ref={ref} className="space-y-8 mb-16">
          {terms.map((term, index) => (
            <motion.div
              key={term.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card p-8 hover:border-primary/50 transition-all">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl">
                    <term.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-4">{term.title}</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {term.content}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Terms */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 text-center">
            Additional <span className="gradient-text">Terms</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {additionalTerms.map((term, index) => (
              <motion.div
                key={term.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <Card className="glass-card p-6 h-full hover:border-primary/50 transition-all">
                  <h3 className="text-xl font-bold mb-3">{term.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {term.content}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-16"
        >
          <Card className="glass-card p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Questions About Our Terms?</h3>
            <p className="text-muted-foreground mb-6">
              If you have any questions about these terms and conditions, our legal team is available to help.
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

export default Terms;
