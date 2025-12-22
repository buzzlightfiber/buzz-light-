import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQ = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: "Are you an official cable or internet service provider?",
      answer: "No. We are an independent third-party assistance platform launched in 2025, and we are not affiliated with, endorsed by, or sponsored by any cable, internet, or streaming service provider."
    },
    {
      question: "Do you sell internet, cable, or streaming plans?",
      answer: "No. We provide guidance and assistance only. We do not sell any plans or services directly."
    },
    {
      question: "Do you charge for your services?",
      answer: "Yes. Our service fees are separate from provider charges and cover the assistance we provide."
    },
    {
      question: "Will I still be billed by my service provider?",
      answer: "Yes. Provider billing remains unchanged. Our assistance fees are additional."
    },
    {
      question: "Do you need my account passwords or sensitive information?",
      answer: "No. We never request provider passwords or sensitive account information."
    },
    {
      question: "Which providers do you support?",
      answer: "We may reference multiple providers for guidance only; no affiliation exists with any provider."
    },
    {
      question: "Are your services refundable?",
      answer: "Yes. Refund requests can be submitted within 7 to 15 days of service purchase, depending on the type of assistance provided. Please review the Refund Policy page for full eligibility details."
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get answers to common questions about our assistance services.
          </p>
        </motion.div>

        {/* FAQ Section */}
        <div ref={ref} className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="mb-4"
            >
              <Card className="glass-card overflow-hidden">
                <Button
                  variant="ghost"
                  className="w-full p-6 text-left justify-between hover:bg-primary/5"
                  onClick={() => toggleItem(index)}
                >
                  <span className="text-lg font-semibold">{faq.question}</span>
                  {openItems.includes(index) ? (
                    <ChevronUp className="w-5 h-5 text-primary" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-primary" />
                  )}
                </Button>
                {openItems.includes(index) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <Card className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
            <p className="text-muted-foreground mb-6">
              Our support team is here to help you with any additional questions.
            </p>
            <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
              Speak With Support
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default FAQ;