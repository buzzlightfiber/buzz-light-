import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Eye, Award, Users, TrendingUp, Heart } from "lucide-react";

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const timeline = [
    { year: "2025", title: "Company Founded", description: "Launched as an independent third-party assistance platform for cable, internet, and streaming services." },
    { year: "2025", title: "Expert Team Assembled", description: "Built a team of experienced specialists dedicated to providing unbiased guidance." },
    { year: "2025", title: "Service Launch", description: "Began offering comprehensive assistance for cable setup, internet optimization, and streaming support." },
    { year: "2025", title: "Customer Growth", description: "Rapid adoption as customers seek independent, expert assistance for their technology needs." },
    { year: "2025", title: "24/7 Support", description: "Established round-the-clock availability to meet customer needs anytime." },
    { year: "2025", title: "Innovation Focus", description: "Continuing to develop new ways to assist customers with their evolving technology requirements." },
  ];

  const values = [
    {
      icon: Target,
      title: "Independent Guidance",
      description: "Providing unbiased assistance without provider affiliations or hidden agendas.",
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Your needs come first. We listen, understand, and provide the best possible support.",
    },
    {
      icon: Heart,
      title: "Honest Service",
      description: "Transparent, straightforward assistance that builds trust and delivers results.",
    },
    {
      icon: TrendingUp,
      title: "Continuous Improvement",
      description: "Always learning and adapting to better serve our customers' evolving needs.",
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
            About <span className="gradient-text">Buzz Light Assist</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're a newly launched independent third-party assistance platform dedicated to helping customers navigate their cable, internet, and streaming needs.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div ref={ref} className="grid md:grid-cols-2 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
          >
            <Card className="glass-card p-8 h-full">
              <div className="mb-6 p-3 bg-gradient-to-br from-primary to-accent rounded-xl w-fit">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                To provide independent, expert assistance for cable, internet, and streaming services. We help customers make informed decisions and resolve issues without provider affiliations or bias.
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-card p-8 h-full">
              <div className="mb-6 p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl w-fit">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                To be the most trusted independent assistance platform, providing unbiased guidance and support for all technology needs. We envision a world where customers have access to honest, expert help.
              </p>
            </Card>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="mb-24"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Our <span className="gradient-text">Journey</span>
          </h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-secondary hidden md:block" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <Card className="glass-card p-6 inline-block">
                      <div className="text-3xl font-bold gradient-text mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </Card>
                  </div>

                  <div className="hidden md:block relative z-10">
                    <div className="w-4 h-4 bg-gradient-to-br from-primary to-accent rounded-full animate-pulse-glow" />
                  </div>

                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mb-24"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Our <span className="gradient-text">Core Values</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass-card p-6 h-full hover:border-primary/50 transition-all group">
                  <div className="mb-4 p-3 bg-gradient-to-br from-primary to-accent rounded-xl w-fit group-hover:scale-110 transition-transform">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="mb-24"
        >
          <Card className="glass-card p-8 md:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">By the Numbers</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">10K+</div>
                  <div className="text-sm md:text-base text-muted-foreground">Customers Assisted</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">2025</div>
                  <div className="text-sm md:text-base text-muted-foreground">Founded</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">24/7</div>
                  <div className="text-sm md:text-base text-muted-foreground">Support</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">100%</div>
                  <div className="text-sm md:text-base text-muted-foreground">Independent</div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Awards & Recognition */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mb-24"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Awards & <span className="gradient-text">Recognition</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { award: "Trusted Assistance", org: "Customer Choice Award" },
              { award: "Independent Service", org: "Consumer Trust Review" },
              { award: "Expert Guidance", org: "Tech Support Excellence" },
              { award: "24/7 Availability", org: "Service Reliability Award" }
            ].map((recognition, index) => (
              <motion.div
                key={recognition.award}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                <Card className="glass-card p-6 text-center hover:border-primary/50 transition-all h-full">
                  <Award className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-bold mb-2">{recognition.award}</h3>
                  <p className="text-sm text-muted-foreground">{recognition.org}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Join Our Team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9 }}
        >
          <Card className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />
            <div className="relative z-10">
              <Users className="w-16 h-16 mx-auto mb-6 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Team</h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
                We're looking for experienced specialists who are passionate about providing independent, expert assistance to customers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/contact">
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

export default About;
