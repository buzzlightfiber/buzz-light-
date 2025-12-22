import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";

const Disclaimer = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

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
            <span className="gradient-text">Disclaimer</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Important information about our services and limitations.
          </p>
        </motion.div>

        {/* Disclaimer Content */}
        <div ref={ref} className="max-w-4xl mx-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            <Card className="glass-card p-8">
              <div className="flex items-start gap-4 mb-6">
                <AlertTriangle className="w-8 h-8 text-yellow-500 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4">Independent Third-Party Service</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Buzz Light Fiber is an independent third-party service assistance startup launched in 2025. We are not affiliated with, endorsed by, or sponsored by any cable, internet, or streaming service provider. All trademarks belong to their respective owners.
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-card p-8">
              <h3 className="text-xl font-bold mb-4">Service Limitations</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>• We provide guidance and assistance only; we do not sell or provide internet, cable, or streaming services</li>
                <li>• Our assistance fees are separate from any provider charges</li>
                <li>• We do not have access to provider systems or accounts</li>
                <li>• Service availability and terms are determined by individual providers</li>
                <li>• We cannot guarantee outcomes or resolve provider-specific issues</li>
              </ul>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <Card className="glass-card p-8">
              <h3 className="text-xl font-bold mb-4">No Warranties</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our assistance services are provided on an "as is" basis. We make no warranties, express or implied, regarding the effectiveness of our guidance or the resolution of any issues. Results may vary based on individual circumstances and provider policies.
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <Card className="glass-card p-8">
              <h3 className="text-xl font-bold mb-4">Limitation of Liability</h3>
              <p className="text-muted-foreground leading-relaxed">
                In no event shall Buzz Light Fiber be liable for any direct, indirect, incidental, special, or consequential damages arising out of or in connection with the use of our assistance services.
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
          >
            <Card className="glass-card p-8">
              <h3 className="text-xl font-bold mb-4">Contact Information</h3>
              <p className="text-muted-foreground leading-relaxed">
                For questions about this disclaimer or our services, please contact us through our Contact page.
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;