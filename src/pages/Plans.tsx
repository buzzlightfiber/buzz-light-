import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Zap, Star, Crown, Shield, Wifi, Clock, Award, ArrowRight, Calculator, HelpCircle, TrendingUp } from "lucide-react";
import { useState } from "react";

const Plans = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedDevices, setSelectedDevices] = useState(5);
  const [selectedActivity, setSelectedActivity] = useState("streaming");

  const plans = [
    {
      name: "Basic Assistance",
      icon: HelpCircle,
      speed: "Standard Support",
      price: "49.99",
      features: [
        "Cable Setup Guidance",
        "Internet Troubleshooting",
        "Basic Streaming Help",
        "Email Support",
        "Standard Response Time",
        "One-Time Consultation",
      ],
      popular: false,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      name: "Premium Assistance",
      icon: Star,
      speed: "Priority Support",
      price: "99.99",
      features: [
        "Advanced Cable Setup",
        "Internet Optimization",
        "Streaming Device Config",
        "Phone & Chat Support",
        "Priority Response",
        "Multiple Consultations",
        "Device Management Help",
        "Business Support Option",
      ],
      popular: true,
      gradient: "from-primary to-accent",
    },
    {
      name: "Complete Assistance",
      icon: Crown,
      speed: "Comprehensive Support",
      price: "149.99",
      features: [
        "Full Cable & Internet Setup",
        "Advanced Network Optimization",
        "Complete Streaming Ecosystem",
        "24/7 Phone Support",
        "Dedicated Account Manager",
        "Unlimited Consultations",
        "Security Guidance",
        "Ongoing Maintenance Help",
        "Business Network Setup",
        "Custom Solutions",
      ],
      popular: false,
      gradient: "from-purple-500 to-pink-500",
    },
  ];

  const comparisonFeatures = [
    { name: "Cable Setup", starter: "Basic", pro: "Advanced", ultra: "Complete" },
    { name: "Internet Support", starter: "Standard", pro: "Priority", ultra: "Comprehensive" },
    { name: "Streaming Help", starter: "Basic", pro: "Device Config", ultra: "Full Ecosystem" },
    { name: "Response Time", starter: "Standard", pro: "Priority", ultra: "Immediate" },
    { name: "Consultations", starter: "One-Time", pro: "Multiple", ultra: "Unlimited" },
    { name: "Phone Support", starter: "—", pro: "✓", ultra: "24/7 Dedicated" },
    { name: "Account Manager", starter: "—", pro: "—", ultra: "✓" },
    { name: "Custom Solutions", starter: "—", pro: "—", ultra: "✓" },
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
            Choose Your <span className="gradient-text">Assistance Package</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Select the level of expert assistance that fits your cable, internet, and streaming needs.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div ref={ref} className="grid md:grid-cols-3 gap-8 mb-24">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className={`relative ${plan.popular ? "md:-mt-4" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-0 right-0 flex justify-center z-10">
                  <span className="bg-gradient-to-r from-primary to-accent text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <Card
                className={`glass-card p-8 h-full flex flex-col relative overflow-hidden group hover:border-primary/50 transition-all ${
                  plan.popular ? "border-primary/50" : ""
                }`}
              >
                {/* Background Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}
                />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon */}
                  <div className={`mb-6 p-3 bg-gradient-to-br ${plan.gradient} rounded-xl w-fit`}>
                    <plan.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Plan Name */}
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-4">{plan.speed}</p>

                  {/* Price */}
                  <div className="mb-6">
                    <span className="text-5xl font-bold gradient-text">${plan.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <Check className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <a href="tel:8333190063" className="w-full">
                    <Button
                      className={`w-full ${
                        plan.popular
                          ? "bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white"
                          : ""
                      }`}
                      variant={plan.popular ? "default" : "outline"}
                      size="lg"
                    >
                      Get Started
                    </Button>
                  </a>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Detailed <span className="gradient-text">Comparison</span>
          </h2>
          
          <Card className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left p-4 font-semibold">Feature</th>
                    <th className="text-center p-4 font-semibold">Starter</th>
                    <th className="text-center p-4 font-semibold bg-primary/10">Pro</th>
                    <th className="text-center p-4 font-semibold">Ultra</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((feature, index) => (
                    <tr
                      key={feature.name}
                      className={`border-b border-border/30 hover:bg-muted/30 transition-colors ${
                        index % 2 === 0 ? "bg-muted/10" : ""
                      }`}
                    >
                      <td className="p-4 font-medium">{feature.name}</td>
                      <td className="text-center p-4 text-muted-foreground">{feature.starter}</td>
                      <td className="text-center p-4 bg-primary/5 font-medium">{feature.pro}</td>
                      <td className="text-center p-4 text-muted-foreground">{feature.ultra}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>

        {/* Speed Calculator Tool */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mb-24"
        >
          <h2 className="text-4xl font-bold text-center mb-4">
            Find Your <span className="gradient-text">Perfect Speed</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Not sure which plan is right for you? Use our interactive calculator to find the perfect speed for your needs.
          </p>

          <Card className="glass-card p-8 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-6">Tell us about your usage</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Number of Devices</label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min="1"
                        max="20"
                        value={selectedDevices}
                        onChange={(e) => setSelectedDevices(Number(e.target.value))}
                        className="flex-1"
                      />
                      <span className="text-2xl font-bold gradient-text w-12 text-center">{selectedDevices}</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-3 block">Primary Activity</label>
                    <div className="grid grid-cols-2 gap-3">
                      {["browsing", "streaming", "gaming", "work"].map((activity) => (
                        <button
                          key={activity}
                          onClick={() => setSelectedActivity(activity)}
                          className={`p-3 rounded-lg border-2 transition-all capitalize ${
                            selectedActivity === activity
                              ? "border-primary bg-primary/10"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          {activity}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-6 rounded-xl border border-primary/30">
                <div className="flex items-center gap-3 mb-4">
                  <Calculator className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-bold">Recommended Plan</h3>
                </div>
                
                <div className="mb-6">
                  <div className="text-4xl font-bold gradient-text mb-2">
                    {selectedDevices <= 5 && selectedActivity !== "gaming" ? "500 Mbps" :
                     selectedDevices <= 10 || selectedActivity === "gaming" ? "1 Gbps" : "5 Gbps"}
                  </div>
                  <p className="text-muted-foreground">
                    Based on {selectedDevices} device{selectedDevices > 1 ? "s" : ""} and {selectedActivity}
                  </p>
                </div>

                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Perfect for your household size</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Optimized for {selectedActivity}</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Room to grow</span>
                  </li>
                </ul>

                <a href="tel:8886329585" className="w-full">
                  <Button className="w-full bg-gradient-to-r from-primary to-accent text-white">
                    View This Plan
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </a>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Plan Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mb-24"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Every Plan <span className="gradient-text">Includes</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "No Contracts", desc: "Cancel anytime, no penalties" },
              { icon: Wifi, title: "Free Router", desc: "Latest WiFi 6 technology" },
              { icon: Clock, title: "Quick Install", desc: "Professional setup included" },
              { icon: Award, title: "Price Lock", desc: "2-year rate guarantee" }
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <Card className="glass-card p-6 text-center hover:border-primary/50 transition-all group h-full">
                  <div className="mb-4 p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl w-fit mx-auto group-hover:scale-110 transition-transform">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQ Section for Plans */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="mb-24"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Common <span className="gradient-text">Questions</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              { q: "Can I upgrade my plan later?", a: "Yes! You can upgrade or downgrade anytime without fees." },
              { q: "Are there data caps?", a: "No data caps on any plan. Use as much as you need." },
              { q: "What's included in installation?", a: "Professional installation with equipment setup is free." },
              { q: "Do prices increase after a year?", a: "No surprise increases. Your rate is locked for 2 years." }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <Card className="glass-card p-6 hover:border-primary/50 transition-all h-full">
                  <div className="flex gap-3 mb-3">
                    <HelpCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold mb-2">{faq.q}</h3>
                      <p className="text-sm text-muted-foreground">{faq.a}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Business Plans CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
        >
          <Card className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />
            <div className="relative z-10">
              <TrendingUp className="w-16 h-16 mx-auto mb-6 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Need a Business Plan?</h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
                We offer custom enterprise solutions with dedicated support, guaranteed uptime, and scalable bandwidth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:8886329585">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white">
                    Contact Sales
                  </Button>
                </a>
                <a href="tel:8886329585">
                  <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10">
                    View Enterprise Plans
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

export default Plans;
