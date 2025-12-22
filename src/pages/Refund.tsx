import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card } from "@/components/ui/card";
import { DollarSign, Calendar, CheckCircle, XCircle, Clock, RefreshCw } from "lucide-react";

const Refund = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const policies = [
    {
      icon: Calendar,
      title: "7-15 Day Refund Window",
      content: "Refund requests can be submitted within 7 to 15 days of service purchase, depending on the type of assistance provided. Please review the eligibility details below for your specific service."
    },
    {
      icon: CheckCircle,
      title: "Eligible Services",
      content: "Refunds are available for assistance services where the guidance has not been fully delivered or utilized. Eligibility depends on the specific type of assistance requested and whether the support has been completed."
    },
    {
      icon: XCircle,
      title: "Non-Refundable Services",
      content: "Services where assistance has been fully provided and delivered, including completed troubleshooting, setup guidance, or consultation that has been acted upon by the customer."
    },
    {
      icon: Clock,
      title: "Refund Processing Time",
      content: "Approved refunds are processed within 7-10 business days. The refund will be credited to your original payment method. Bank processing times may vary. You'll receive confirmation via email once the refund has been processed."
    },
    {
      icon: RefreshCw,
      title: "How to Request a Refund",
      content: "Contact our support team via phone at (888) 632-9585 or email at buzzlightassist@gmail.com. Provide your service details and reason for refund request. Our team will review eligibility and guide you through the process."
    },
    {
      icon: DollarSign,
      title: "Service Fee Refunds",
      content: "Refunds are calculated based on the assistance provided versus the assistance delivered. Partial refunds may apply for services that were partially completed. All refund determinations are made on a case-by-case basis."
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
            <DollarSign className="w-12 h-12 text-primary mx-auto" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Refund <span className="gradient-text">Policy</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
            Our refund policy ensures fair treatment for all assistance services. Review the eligibility criteria below.
          </p>
          <p className="text-sm text-muted-foreground">
            Last Updated: January 2025
          </p>
        </motion.div>

        {/* Policy Sections */}
        <div ref={ref} className="space-y-8">
          {policies.map((policy, index) => (
            <motion.div
              key={policy.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card p-8 hover:border-primary/50 transition-all">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl">
                    <policy.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-4">{policy.title}</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {policy.content}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Important Notice */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-16"
        >
          <Card className="glass-card p-8 border-primary/30">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-primary" />
              Fair Use Policy
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Our refund policy is designed to be fair to all customers. We reserve the right to deny refunds in cases of policy abuse or fraudulent activity. All refund requests are reviewed on a case-by-case basis to ensure fairness.
            </p>
          </Card>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="mt-8"
        >
          <Card className="glass-card p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Need Help with a Refund?</h3>
            <p className="text-muted-foreground mb-6">
              Our customer support team is here to assist you with any refund-related questions or requests.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="tel:8886329585" className="text-primary hover:text-accent transition-colors font-semibold">
                📞 (888) 632-9585
              </a>
              <span className="text-muted-foreground hidden sm:inline">|</span>
              <a href="mailto:buzzlightassist@gmail.com" className="text-primary hover:text-accent transition-colors font-semibold">
                ✉️ buzzlightassist@gmail.com
              </a>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Refund;
