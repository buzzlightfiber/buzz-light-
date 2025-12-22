import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Search, Check, X } from "lucide-react";

const Coverage = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [zipCode, setZipCode] = useState("");
  const [checkResult, setCheckResult] = useState<"available" | "unavailable" | null>(null);

  const handleCheckAvailability = () => {
    // Simulate availability check
    const isAvailable = Math.random() > 0.3;
    setCheckResult(isAvailable ? "available" : "unavailable");
  };

  const coverageAreas = [
    { city: "San Francisco", state: "CA", coverage: "100%", color: "from-green-500 to-emerald-500" },
    { city: "Los Angeles", state: "CA", coverage: "98%", color: "from-green-500 to-emerald-500" },
    { city: "San Diego", state: "CA", coverage: "95%", color: "from-green-500 to-emerald-500" },
    { city: "Seattle", state: "WA", coverage: "92%", color: "from-blue-500 to-cyan-500" },
    { city: "Portland", state: "OR", coverage: "88%", color: "from-blue-500 to-cyan-500" },
    { city: "Austin", state: "TX", coverage: "85%", color: "from-yellow-500 to-orange-500" },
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
            Check Our <span className="gradient-text">Coverage</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See if HyperSpeed is available in your area. We're constantly expanding our fiber-optic network.
          </p>
        </motion.div>

        {/* Availability Checker */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto mb-24"
        >
          <Card className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-6 text-center">Check Availability</h2>
            
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="relative flex-grow">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Enter your ZIP code"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    className="pl-10 h-12 bg-background/50"
                  />
                </div>
                <a href="tel:8886329585">
                  <Button
                    size="lg"
                    onClick={handleCheckAvailability}
                    disabled={zipCode.length < 5}
                    className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white"
                  >
                    <Search className="w-5 h-5 mr-2" />
                    Check
                  </Button>
                </a>
              </div>

              {checkResult && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`p-6 rounded-xl ${
                    checkResult === "available"
                      ? "bg-green-500/10 border border-green-500/30"
                      : "bg-red-500/10 border border-red-500/30"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    {checkResult === "available" ? (
                      <div className="p-2 bg-green-500 rounded-full">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                    ) : (
                      <div className="p-2 bg-red-500 rounded-full">
                        <X className="w-5 h-5 text-white" />
                      </div>
                    )}
                    <h3 className="text-xl font-bold">
                      {checkResult === "available"
                        ? "Great News! We're Available"
                        : "Not Available Yet"}
                    </h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    {checkResult === "available"
                      ? "HyperSpeed fiber-optic internet is available in your area. Get connected today!"
                      : "We're not in your area yet, but we're expanding fast. Leave your contact info to be notified."}
                  </p>
                  <a href="tel:8886329585">
                    <Button
                      className={
                        checkResult === "available"
                          ? "bg-gradient-to-r from-primary to-accent text-white"
                          : ""
                      }
                    >
                      {checkResult === "available" ? "View Plans" : "Notify Me"}
                    </Button>
                  </a>
                </motion.div>
              )}
            </div>
          </Card>
        </motion.div>

        {/* Coverage Map Visualization */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-24"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Our <span className="gradient-text">Coverage Areas</span>
          </h2>

          <Card className="glass-card p-12 relative overflow-hidden">
            {/* Simulated Map Background */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary rounded-full blur-3xl animate-pulse" />
              <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-accent rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
              <div className="absolute top-1/2 left-1/2 w-36 h-36 bg-secondary rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
            </div>

            <div className="relative z-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coverageAreas.map((area, index) => (
                <motion.div
                  key={area.city}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass-card p-6 hover:border-primary/50 transition-all group">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold">{area.city}</h3>
                        <p className="text-muted-foreground text-sm">{area.state}</p>
                      </div>
                      <div className={`p-2 bg-gradient-to-br ${area.color} rounded-lg group-hover:scale-110 transition-transform`}>
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="mb-2">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Coverage</span>
                        <span className="font-semibold gradient-text">{area.coverage}</span>
                      </div>
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: area.coverage } : {}}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className={`h-full bg-gradient-to-r ${area.color}`}
                        />
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Network Infrastructure */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mb-24"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Our <span className="gradient-text">Infrastructure</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Fiber Optic Network", desc: "100% fiber-to-the-home technology with no copper bottlenecks", value: "15,000+ miles" },
              { title: "Network Capacity", desc: "Industry-leading bandwidth with room to scale", value: "100 Tbps" },
              { title: "Data Centers", desc: "Redundant facilities for maximum reliability", value: "12 locations" }
            ].map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Card className="glass-card p-8 text-center hover:border-primary/50 transition-all h-full">
                  <div className="text-5xl font-bold gradient-text mb-4">{stat.value}</div>
                  <h3 className="text-xl font-bold mb-3">{stat.title}</h3>
                  <p className="text-muted-foreground">{stat.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Coming Soon Areas */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mb-24"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Coming <span className="gradient-text">Soon</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { city: "Phoenix", state: "AZ", eta: "Q2 2026" },
              { city: "Denver", state: "CO", eta: "Q3 2026" },
              { city: "Boston", state: "MA", eta: "Q4 2026" },
              { city: "Miami", state: "FL", eta: "Q1 2027" },
              { city: "Chicago", state: "IL", eta: "Q2 2027" },
              { city: "Atlanta", state: "GA", eta: "Q3 2027" }
            ].map((area, index) => (
              <motion.div
                key={area.city}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.05 }}
              >
                <Card className="glass-card p-6 hover:border-primary/50 transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-bold">{area.city}</h3>
                      <p className="text-muted-foreground text-sm">{area.state}</p>
                    </div>
                    <div className="px-3 py-1 bg-primary/20 rounded-full text-xs font-semibold text-primary">
                      {area.eta}
                    </div>
                  </div>
                  <a href="tel:8886329585" className="w-full">
                    <Button variant="outline" size="sm" className="w-full hover:bg-primary/10">
                      Get Notified
                    </Button>
                  </a>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Expansion Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
        >
          <Card className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Expanding to New Areas</h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
                We're actively expanding our fiber-optic network. If we're not in your area yet, register your interest to be first in line.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:8886329585">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white">
                    Register Interest
                  </Button>
                </a>
                <a href="tel:8886329585">
                  <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10">
                    View Expansion Plans
                  </Button>
                </a>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Coverage;
