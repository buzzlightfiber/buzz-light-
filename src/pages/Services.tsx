import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wifi, Building2, Tv, Shield, Cloud, Headphones, Globe, Zap } from "lucide-react";

const Services = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const services = [
    {
      icon: Zap,
      title: "Cable Setup Assistance",
      description: "Expert guidance for setting up your cable service, troubleshooting connections, and optimizing your viewing experience.",
      features: ["Installation help", "Signal optimization", "Channel lineup guidance", "Equipment troubleshooting"],
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      icon: Wifi,
      title: "Internet Guidance",
      description: "Professional assistance with internet service selection, speed optimization, and connectivity issues.",
      features: ["Provider recommendations", "Speed testing", "Network setup", "WiFi optimization"],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Tv,
      title: "Streaming Support",
      description: "Help with streaming services, device setup, content access, and streaming quality improvements.",
      features: ["Device configuration", "App troubleshooting", "Quality optimization", "Content guidance"],
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Building2,
      title: "Business Solutions",
      description: "Specialized assistance for business internet, multiple device management, and commercial service needs.",
      features: ["Business provider options", "Multi-device setup", "Usage monitoring", "Dedicated support"],
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: Shield,
      title: "Security Guidance",
      description: "Advice on securing your devices, protecting your data, and maintaining online safety.",
      features: ["Device security", "Password management", "Safe browsing tips", "Privacy protection"],
      gradient: "from-red-500 to-rose-500",
    },
    {
      icon: Cloud,
      title: "Device Management",
      description: "Assistance with connecting and managing multiple devices, smart home setup, and device troubleshooting.",
      features: ["Multi-device support", "Smart home guidance", "Device compatibility", "Network management"],
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock assistance for all your cable, internet, and streaming questions and issues.",
      features: ["Phone support", "Email assistance", "Remote guidance", "Emergency help"],
      gradient: "from-teal-500 to-cyan-500",
    },
    {
      icon: Globe,
      title: "General Consultation",
      description: "Comprehensive guidance on service options, plan comparisons, and technology recommendations.",
      features: ["Plan comparison", "Service recommendations", "Technology advice", "Billing guidance"],
      gradient: "from-violet-500 to-purple-500",
    },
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
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Expert assistance services for all your cable, internet, and streaming needs. Get the guidance you need from our experienced team.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card p-8 h-full hover:border-primary/50 transition-all group relative overflow-hidden">
                {/* Background Gradient on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`mb-6 p-3 bg-gradient-to-br ${service.gradient} rounded-xl w-fit group-hover:scale-110 transition-transform`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a href="tel:8886329585" className="w-full">
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-primary/10 group-hover:border-primary/50 transition-all"
                    >
                      Learn More
                    </Button>
                  </a>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Our Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose <span className="gradient-text">Buzz Light Assist</span>?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-card p-8 text-center">
              <div className="mb-4 inline-block p-4 bg-gradient-to-br from-primary to-accent rounded-2xl">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Independent Guidance</h3>
              <p className="text-muted-foreground">
                Unbiased assistance without provider affiliations. We help you make informed decisions.
              </p>
            </Card>

            <Card className="glass-card p-8 text-center">
              <div className="mb-4 inline-block p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Expert Support</h3>
              <p className="text-muted-foreground">
                Professional assistance from experienced specialists who understand your technology needs.
              </p>
            </Card>

            <Card className="glass-card p-8 text-center">
              <div className="mb-4 inline-block p-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">24/7 Availability</h3>
              <p className="text-muted-foreground">
                Round-the-clock support ready to assist you whenever you need help with your services.
              </p>
            </Card>
          </div>
        </motion.div>

        {/* Customer Success Stories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="mb-24"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Success <span className="gradient-text">Stories</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Home Setup Success", desc: "Family received expert guidance for cable and internet setup, resolving all connectivity issues.", metric: "Complete setup" },
              { title: "Business Optimization", desc: "Small business got assistance with internet provider selection and device management for 20+ employees.", metric: "20+ devices" },
              { title: "Streaming Solutions", desc: "Customer received comprehensive help with streaming device configuration and service optimization.", metric: "All devices working" }
            ].map((story, index) => (
              <motion.div
                key={story.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <Card className="glass-card p-6 hover:border-primary/50 transition-all h-full">
                  <div className="text-4xl font-bold gradient-text mb-3">{story.metric}</div>
                  <h3 className="text-xl font-bold mb-3">{story.title}</h3>
                  <p className="text-muted-foreground">{story.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
        >
          <Card className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Assistance?</h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
                Get expert guidance for your cable, internet, and streaming needs. Our team is ready to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:8886329585">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white">
                    Get Assistance
                  </Button>
                </a>
                <a href="/contact">
                  <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10">
                    Contact Us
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

export default Services;
