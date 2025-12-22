import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Zap, Shield, Clock, Award, ArrowRight, Wifi, Users, TrendingUp, Rocket, Globe, Star, CheckCircle, Package, Headphones, MonitorPlay, Smartphone, Plus, Minus, MessageCircle, Quote } from "lucide-react";
import { useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import heroImage from "@/assets/image2.png";
import wifiDevice from "@/assets/wifi-device.png";
import fiberCable from "@/assets/fiber-cable.jpg";
import cableModem from "@/assets/cable-modem.jpg";
import internetConnection from "@/assets/internet-connection.jpg";
import { useRef } from "react";

const Home = () => {
  const [heroRef, heroInView] = useInView({ triggerOnce: true });
  const [featuresRef, featuresInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [cableRef, cableInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [internetRef, internetInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [benefitsRef, benefitsInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [testimonialsRef, testimonialsInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [processRef, processInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [faqRef, faqInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  
  const parallaxRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const features = [
    {
      icon: Zap,
      title: "Expert Guidance",
      description: "Get professional assistance from our experienced support specialists who understand your cable, internet, and streaming needs.",
    },
    {
      icon: Shield,
      title: "Independent Support",
      description: "Receive unbiased help without provider affiliations. We guide you to the best options for your situation.",
    },
    {
      icon: Clock,
      title: "24/7 Assistance",
      description: "Our support team is available around the clock to help you navigate technical issues and service questions.",
    },
    {
      icon: Award,
      title: "Trusted Service",
      description: "Join thousands of satisfied customers who have received reliable assistance and guidance from our platform.",
    },
  ];

  const stats = [
    { icon: Users, value: "10K+", label: "Customers Assisted" },
    { icon: Headphones, value: "24/7", label: "Support Available" },
    { icon: TrendingUp, value: "Expert", label: "Guidance" },
    { icon: Award, value: "Independent", label: "Platform" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Home User",
      location: "San Francisco, CA",
      content: "Buzz Light Assist helped me navigate my cable setup perfectly. Their guidance was clear and independent - no pushing specific providers. Highly recommend!",
      rating: 5,
      plan: "Cable Setup"
    },
    {
      name: "Michael Chen",
      role: "Small Business Owner",
      location: "Austin, TX",
      content: "Needed help with internet options for my office. Their experts provided unbiased advice and helped me choose the right service. Professional and helpful.",
      rating: 5,
      plan: "Business Internet"
    },
    {
      name: "Emily Rodriguez",
      role: "Family User",
      location: "Miami, FL",
      content: "Struggling with streaming issues. Buzz Light Assist guided me through troubleshooting and provider options. Their support is outstanding.",
      rating: 5,
      plan: "Streaming Support"
    },
    {
      name: "David Park",
      role: "Tech Enthusiast",
      location: "Seattle, WA",
      content: "As someone who knows tech, I was impressed by their knowledgeable assistance. They helped me optimize my setup without any sales pressure.",
      rating: 5,
      plan: "Setup Optimization"
    },
    {
      name: "Jessica Martinez",
      role: "Remote Worker",
      location: "Denver, CO",
      content: "Their 24/7 support helped me resolve connectivity issues quickly. Independent guidance I can trust for all my communication needs.",
      rating: 5,
      plan: "Connectivity Help"
    },
    {
      name: "Alex Thompson",
      role: "Student",
      location: "Boston, MA",
      content: "Needed assistance with streaming services. Buzz Light Assist provided clear, helpful guidance without any hidden agendas. Great service!",
      rating: 5,
      plan: "Streaming Guidance"
    }
  ];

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

  const benefits = [
    { icon: CheckCircle, title: "Expert Guidance", desc: "Professional assistance from knowledgeable specialists" },
    { icon: Shield, title: "Independent Advice", desc: "Unbiased recommendations without provider influence" },
    { icon: Clock, title: "24/7 Support", desc: "Round-the-clock assistance when you need it" },
    { icon: Award, title: "Trusted Service", desc: "Reliable help from a dedicated support team" },
    { icon: Headphones, title: "Personal Support", desc: "Direct access to experienced assistance specialists" },
    { icon: Package, title: "Comprehensive Help", desc: "Guidance for cable, internet, and streaming issues" }
  ];

  const processSteps = [
    { step: "1", title: "Contact Us", desc: "Reach out to our support team with your cable, internet, or streaming needs" },
    { step: "2", title: "Get Assessment", desc: "Our specialists evaluate your situation and provide expert guidance" },
    { step: "3", title: "Receive Assistance", desc: "Get personalized help and support for your specific requirements" },
    { step: "4", title: "Ongoing Support", desc: "Continue to receive guidance as needed for your services" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Parallax */}
      <section
        ref={parallaxRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Animated Background */}
        <motion.div 
          style={{ y, opacity }}
          className="absolute inset-0 z-0"
        >
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${heroBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background" />
        </motion.div>
        
        {/* Animated Gradient Orbs */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-r from-primary/30 to-accent/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0],
            x: [0, -40, 0],
            y: [0, 40, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-r from-accent/30 to-secondary/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            x: [0, 30, 0],
            y: [0, -20, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-full blur-3xl"
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content with Stagger Animation */}
            <motion.div
              ref={heroRef}
              initial={{ opacity: 0, x: -50 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={heroInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-block mb-6 px-6 py-3 glass-card rounded-full text-sm font-medium"
              >
                <motion.span 
                  className="gradient-text flex items-center gap-2"
                  animate={{ opacity: [1, 0.7, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Rocket className="w-4 h-4" />
                  Independent Assistance Platform
                </motion.span>
              </motion.div>
              
              <motion.h1 
                className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={heroInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 }}
                >
                  Cable, Internet &
                </motion.span>
                <br />
                <motion.span 
                  className="gradient-text"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={heroInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5, type: "spring" }}
                >
                  Streaming Assistance
                </motion.span>
              </motion.h1>
              
              <motion.p 
                className="text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
              >
                Get expert guidance and support for your cable, internet, and streaming needs. Our independent assistance platform helps you navigate options and resolve issues.
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 }}
              >
                <Link to="/contact">
                  <Button size="lg" className="bg-gradient-to-r from-primary via-purple-500 to-accent hover:opacity-90 text-white font-semibold px-10 py-7 text-lg group relative overflow-hidden">
                    <motion.span
                      className="absolute inset-0 bg-white"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.5 }}
                      style={{ opacity: 0.1 }}
                    />
                    Get Assistance
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="outline" className="border-2 border-primary/50 hover:bg-primary/10 hover:border-primary px-10 py-7 text-lg font-semibold">
                    Our Services
                  </Button>
                </Link>
              </motion.div>

              {/* Quick Stats */}
              <motion.div 
                className="flex gap-8 flex-wrap"
                initial={{ opacity: 0 }}
                animate={heroInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.8 }}
              >
                {[
                  { value: "24/7", label: "Support" },
                  { value: "Expert", label: "Guidance" },
                  { value: "Independent", label: "Platform" }
                ].map((stat, i) => (
                  <motion.div 
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={heroInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 + (i * 0.1) }}
                  >
                    <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* 3D Visual Elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
              animate={heroInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative perspective-1000"
            >
              <motion.div className="relative mt-12 md:mt-20 lg:mt-28">
                <motion.div
                  animate={{ 
                    y: [0, -20, 0],
                    rotateZ: [-2, 2, -2]
                  }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  <motion.img
                    src={heroImage}
                    alt="HyperSpeed Internet"
                    className="w-full max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto drop-shadow-2xl"
                    whileHover={{ scale: 1.05, rotateZ: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  />
                </motion.div>
                
                {/* Animated Rings */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 border-2 border-primary/30 rounded-full"
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0, 0.5]
                    }}
                    transition={{ 
                      duration: 3,
                      delay: i * 1,
                      repeat: Infinity,
                      ease: "easeOut"
                    }}
                  />
                ))}
                
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/30 rounded-full blur-3xl"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Disclosure Section */}
      <section className="py-16 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Card className="glass-card p-8">
              <p className="text-lg text-muted-foreground leading-relaxed">
                <strong>Important Disclosure:</strong> We are an independent third-party service assistance startup, launched in 2025, and are not affiliated with, endorsed by, or sponsored by any cable, internet, or streaming service provider.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section with Bento Grid Layout */}
      <section ref={featuresRef} className="py-32 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={featuresInView ? { opacity: 1, x: 0 } : {}}
              className="order-2 lg:order-1"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={featuresInView ? { opacity: 1, scale: 1 } : {}}
                className="inline-block px-6 py-3 glass-card rounded-full text-sm font-medium mb-6"
              >
                <span className="gradient-text flex items-center gap-2">
                  <Star className="w-4 h-4" />
                  Our Services
                </span>
              </motion.div>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
                Why Choose <span className="gradient-text">Buzz Light Assist</span>?
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Experience expert, independent assistance for all your cable, internet, and streaming needs.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={featuresInView ? { opacity: 1, x: 0 } : {}}
              className="order-1 lg:order-2"
            >
              <div className="relative rounded-3xl overflow-hidden group">
                <img 
                  src={wifiDevice} 
                  alt="WiFi Device" 
                  className="w-full h-auto transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
            </motion.div>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50, rotateX: -10 }}
                animate={featuresInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={index === 0 || index === 3 ? "lg:col-span-2" : ""}
              >
                <Card className="glass-card p-8 h-full hover:border-primary/50 transition-all group cursor-pointer relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={false}
                  />
                  
                  <div className="relative z-10">
                    <motion.div 
                      className="mb-6 p-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl w-fit"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <feature.icon className="w-10 h-10 text-primary" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:gradient-text transition-all">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                    
                    <motion.div
                      className="mt-4 flex items-center text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={{ x: -10 }}
                      whileHover={{ x: 0 }}
                    >
                      Learn more <ArrowRight className="ml-2 w-4 h-4" />
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={statsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="mb-4 inline-block p-4 glass-card rounded-2xl">
                  <stat.icon className="w-8 h-8 text-primary mx-auto" />
                </div>
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Showcase Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative rounded-2xl overflow-hidden group"
            >
              <img 
                src={fiberCable} 
                alt="Fiber Optic Technology" 
                className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold text-white mb-2">Fiber Optic Network</h3>
                <p className="text-white/80">Pure fiber connectivity</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden group"
            >
              <img 
                src={cableModem} 
                alt="Modern Equipment" 
                className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold text-white mb-2">Latest Equipment</h3>
                <p className="text-white/80">WiFi 6 technology included</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="relative rounded-2xl overflow-hidden group"
            >
              <img 
                src={internetConnection} 
                alt="High-Speed Connection" 
                className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold text-white mb-2">Blazing Speed</h3>
                <p className="text-white/80">Up to 10 Gbps</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fiber Cable Technology Section */}
      <section ref={cableRef} className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={cableInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <div className="relative rounded-3xl overflow-hidden group">
                <img 
                  src={fiberCable} 
                  alt="Fiber Optic Cable Technology" 
                  className="w-full h-auto transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={cableInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <div className="inline-block px-4 py-2 glass-card rounded-full text-sm font-medium mb-6">
                <span className="gradient-text">🌐 Next-Gen Technology</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Premium <span className="gradient-text">Fiber Optic</span> Cables
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Experience the future of internet connectivity with our state-of-the-art fiber optic infrastructure. Ultra-fast data transmission with virtually zero latency.
              </p>
              <div className="space-y-4">
                {[
                  { label: "Lightning Speed", value: "Up to 10 Gbps" },
                  { label: "Reliability", value: "99.9% Uptime" },
                  { label: "Coverage", value: "Nationwide Network" },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={cableInView ? { opacity: 1, y: 0 } : {}}
                    className="flex items-center justify-between glass-card p-4 rounded-xl"
                  >
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-bold gradient-text">{item.value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cable & Internet Equipment Section */}
      <section ref={internetRef} className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={internetInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Professional <span className="gradient-text">Equipment</span> Included
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get premium-grade modems and routers with every plan. No extra cost, no hidden fees.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={internetInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <Card className="glass-card overflow-hidden group h-full">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={cableModem} 
                    alt="High-Speed Cable Modem and Router" 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <Wifi className="w-6 h-6 text-primary" />
                    WiFi 6 Router & Modem
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Latest WiFi 6 technology with enhanced speed, capacity, and coverage. Supports multiple devices simultaneously without performance degradation.
                  </p>
                  <ul className="space-y-2">
                    {["Dual-band connectivity", "Gigabit ethernet ports", "Advanced security features", "Smart device management"].map((feature) => (
                      <li key={feature} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={internetInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              <Card className="glass-card overflow-hidden group h-full">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={internetConnection} 
                    alt="High-Speed Internet Connection" 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <Zap className="w-6 h-6 text-primary" />
                    Direct Fiber Connection
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Pure fiber-to-home connectivity delivering symmetrical upload and download speeds. No copper bottlenecks, just pure optical performance.
                  </p>
                  <ul className="space-y-2">
                    {["Symmetrical speeds", "Ultra-low latency", "Future-proof technology", "Professional installation"].map((feature) => (
                      <li key={feature} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Grid Section */}
      <section ref={benefitsRef} className="py-32 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={benefitsInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Everything You <span className="gradient-text">Need</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive features included with every plan
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={benefitsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, rotateZ: 1 }}
              >
                <Card className="glass-card p-6 h-full border-2 border-transparent hover:border-primary/50 transition-all group">
                  <div className="flex items-start gap-4">
                    <motion.div
                      className="p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-bold mb-1 group-hover:gradient-text transition-all">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Process Section */}
      <section ref={processRef} className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-20"
          >
            <motion.div
              className="inline-block px-6 py-3 glass-card rounded-full text-sm font-medium mb-6"
            >
              <span className="gradient-text flex items-center gap-2 justify-center">
                <Globe className="w-4 h-4" />
                Simple Process
              </span>
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Get Connected in <span className="gradient-text">4 Easy Steps</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From availability check to going online - we make it seamless
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-primary/20 via-accent/50 to-primary/20" />
            
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 50 }}
                animate={processInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="relative"
              >
                <Card className="glass-card p-8 text-center h-full hover:border-primary/50 transition-all group">
                  <motion.div
                    className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-xl"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    {step.step}
                  </motion.div>
                  
                  <div className="mt-8">
                    <h3 className="text-xl font-bold mb-3 group-hover:gradient-text transition-all">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section with Masonry Layout */}
      <section ref={testimonialsRef} className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={testimonialsInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-20"
          >
            <motion.div
              className="inline-block px-6 py-3 glass-card rounded-full text-sm font-medium mb-6"
            >
              <span className="gradient-text flex items-center gap-2 justify-center">
                <MessageCircle className="w-4 h-4" />
                Customer Stories
              </span>
            </motion.div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Loved by <span className="gradient-text">500K+</span> Customers
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Real experiences from real people who made the switch to HyperSpeed
            </p>
          </motion.div>

          {/* Masonry Grid Layout */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={testimonialsInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6, type: "spring" }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={index % 3 === 1 ? "lg:mt-8" : ""}
              >
                <Card className="glass-card p-8 h-full hover:border-primary/50 transition-all group relative overflow-hidden">
                  {/* Quote Icon */}
                  <motion.div 
                    className="absolute -top-2 -right-2 text-primary/10"
                    animate={{ rotate: [0, 5, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <Quote className="w-24 h-24" />
                  </motion.div>
                  
                  <div className="relative z-10">
                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0, rotate: -180 }}
                          animate={testimonialsInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                          transition={{ delay: index * 0.1 + i * 0.05 }}
                        >
                          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        </motion.div>
                      ))}
                    </div>
                    
                    {/* Content */}
                    <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                      "{testimonial.content}"
                    </p>
                    
                    {/* User Info */}
                    <div className="flex items-center gap-4 mb-4">
                      <motion.div 
                        className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        {testimonial.name.charAt(0)}
                      </motion.div>
                      <div className="flex-1">
                        <div className="font-bold text-lg">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                          <Globe className="w-3 h-3" />
                          {testimonial.location}
                        </div>
                      </div>
                    </div>
                    
                    {/* Plan Badge */}
                    <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full">
                      <span className="text-sm font-semibold gradient-text">{testimonial.plan} Plan</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* View More Reviews CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={testimonialsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center mt-12"
          >
            <Button variant="outline" size="lg" className="border-2 border-primary/50 hover:bg-primary/10 hover:border-primary px-8 py-6 text-lg font-semibold">
              Read More Reviews
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Interactive Device Showcase */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Perfect for <span className="gradient-text">Every Device</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Stream, game, work, and connect on unlimited devices simultaneously
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MonitorPlay, title: "4K Streaming", desc: "Buffer-free on all platforms" },
              { icon: Smartphone, title: "Mobile Devices", desc: "Seamless connectivity" },
              { icon: Wifi, title: "Smart Home", desc: "Connect all IoT devices" },
              { icon: Users, title: "Multiple Users", desc: "No slowdowns ever" }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="glass-card p-8 text-center h-full hover:border-primary/50 transition-all group">
                  <motion.div
                    className="mx-auto mb-4 p-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl w-fit"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <item.icon className="w-10 h-10 text-primary" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-all">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section ref={faqRef} className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-20"
          >
            <motion.div
              className="inline-block px-6 py-3 glass-card rounded-full text-sm font-medium mb-6"
            >
              <span className="gradient-text flex items-center gap-2 justify-center">
                <MessageCircle className="w-4 h-4" />
                Have Questions?
              </span>
            </motion.div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Everything you need to know about HyperSpeed Internet
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="grid gap-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={faqInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card 
                    className={`glass-card transition-all cursor-pointer ${
                      openFaq === index ? "border-primary/50" : "hover:border-primary/30"
                    }`}
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold mb-2 flex items-center gap-3">
                            <span className="text-primary text-2xl font-bold">Q{index + 1}</span>
                            <span className="group-hover:gradient-text transition-all">{faq.question}</span>
                          </h3>
                          
                          <motion.div
                            initial={false}
                            animate={{
                              height: openFaq === index ? "auto" : 0,
                              opacity: openFaq === index ? 1 : 0
                            }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <p className="text-muted-foreground leading-relaxed text-lg mt-4 pl-11">
                              {faq.answer}
                            </p>
                          </motion.div>
                        </div>
                        
                        <motion.div
                          animate={{ rotate: openFaq === index ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className="flex-shrink-0"
                        >
                          {openFaq === index ? (
                            <div className="p-2 bg-primary/20 rounded-full">
                              <Minus className="w-5 h-5 text-primary" />
                            </div>
                          ) : (
                            <div className="p-2 bg-muted rounded-full">
                              <Plus className="w-5 h-5" />
                            </div>
                          )}
                        </motion.div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Support CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center mt-16"
          >
            <Card className="glass-card p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold mb-3">
                Still have questions?
              </h3>
              <p className="text-muted-foreground mb-6">
                Our support team is available 24/7 to help you with any questions or concerns.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-semibold px-8">
                    Contact Support
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10">
                  Live Chat
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CTA Section with Enhanced Animation */}
      <section className="py-32 relative overflow-hidden">
        <motion.div 
          className="absolute inset-0"
          animate={{ 
            background: [
              "radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 50%, rgba(168, 85, 247, 0.15) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="glass-card p-12 md:p-16 relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary/20 via-purple-500/20 to-accent/20"
                animate={{ 
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              />
              
              <div className="relative z-10 text-center max-w-4xl mx-auto">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="mb-8"
                >
                  <div className="inline-block p-6 bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl">
                    <Rocket className="w-16 h-16 text-primary" />
                  </div>
                </motion.div>
                
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
                  Ready to Experience
                  <br />
                  <span className="gradient-text">True Speed</span>?
                </h2>
                <p className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed">
                  Join 500,000+ satisfied customers and transform your internet experience today.
                  <br />
                  No contracts. No hidden fees. Just pure performance.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/plans">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button size="lg" className="bg-gradient-to-r from-primary via-purple-500 to-accent hover:opacity-90 text-white font-bold px-12 py-8 text-xl">
                        Get Started Now
                        <ArrowRight className="ml-2 w-6 h-6" />
                      </Button>
                    </motion.div>
                  </Link>
                  <Link to="/contact">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button size="lg" variant="outline" className="border-2 border-primary/50 hover:bg-primary/10 hover:border-primary px-12 py-8 text-xl font-semibold">
                        Contact Sales
                      </Button>
                    </motion.div>
                  </Link>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
