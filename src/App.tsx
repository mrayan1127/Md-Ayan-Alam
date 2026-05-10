/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ArrowRight, 
  ExternalLink, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Calendar, 
  Briefcase, 
  Users, 
  Smile,
  Send,
  Facebook,
  Instagram,
  MessageCircle
} from "lucide-react";
import Navbar from "./components/Navbar.tsx";
import { SectionHeader, SectionWrapper } from "./components/LayoutUI.tsx";
import { 
  HERO_DATA, 
  ABOUT_DATA, 
  SERVICES, 
  PROJECTS, 
  PRICING_PACKAGES, 
  EXTRA_SERVICES, 
  CONTACT_INFO 
} from "./data/portfolioData.ts";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <SectionWrapper id="home" className="pt-40 md:pt-48 pb-20 overflow-hidden relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-primary font-medium mb-4 block text-lg">{HERO_DATA.greeting}</span>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold font-display leading-[1.05] mb-6 tracking-tight">
              {HERO_DATA.name}
            </h1>
            <h2 className="text-2xl md:text-3xl text-gradient font-semibold mb-6">
              {HERO_DATA.title}
            </h2>
            <p className="text-white/70 text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
              {HERO_DATA.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary px-8">
                Hire Me <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#projects" className="btn-secondary px-8">
                View Projects
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="absolute inset-0 bg-brand-primary/20 blur-[120px] rounded-full -z-10" />
            <div className="relative w-full max-w-[480px] lg:w-[480px] lg:h-[510px] aspect-[16/17] lg:aspect-auto rounded-[2.5rem] overflow-hidden border border-white/10 group shadow-2xl">
              <img 
                src={HERO_DATA.image} 
                alt={HERO_DATA.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/80 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* About Section */}
      <SectionWrapper id="about" className="bg-surface/30">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <SectionHeader 
              smallTitle={ABOUT_DATA.smallTitle}
              title={ABOUT_DATA.mainTitle}
              subtitle={ABOUT_DATA.description}
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            {ABOUT_DATA.stats.map((stat, idx) => {
              const Icon = idx === 0 ? Calendar : idx === 1 ? Briefcase : idx === 2 ? Users : Smile;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-8 rounded-3xl group hover:border-brand-primary/50 transition-colors"
                >
                  <Icon className="w-8 h-8 text-brand-primary mb-4 group-hover:scale-110 transition-transform" />
                  <div className="text-3xl font-bold font-display mb-1">{stat.value}</div>
                  <div className="text-sm text-white/50">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </SectionWrapper>

      {/* Services Section */}
      <SectionWrapper id="services">
        <SectionHeader 
          smallTitle="SERVICES"
          title="WordPress Services I Provide"
          centered
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-10 rounded-[2.5rem] group hover:bg-white/[0.08] transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center mb-8 group-hover:bg-brand-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-brand-primary" />
              </div>
              <h3 className="text-2xl font-bold font-display mb-4">{service.title}</h3>
              <p className="text-white font-medium mb-4">
                {service.shortIntro}
              </p>
              <ul className="space-y-3 mb-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-white/60 group/item">
                    <CheckCircle2 className="w-4 h-4 text-brand-primary mt-1 flex-shrink-0 group-hover/item:scale-125 transition-transform" />
                    <span className="text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Projects Section */}
      <SectionWrapper id="projects" className="bg-surface/30">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <SectionHeader 
            smallTitle="PROJECTS"
            title="Recent Projects"
          />
          <a href="#contact" className="mb-12 flex items-center gap-2 text-brand-primary font-medium hover:gap-3 transition-all">
            Ready to start your project? <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        
        <div className="grid md:grid-cols-2 gap-10">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group glass-card rounded-[2.5rem] overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(139,92,246,0.15)] hover:border-brand-primary/30"
            >
              {/* Image Container with Scrolling Reveal */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1a1a]">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-auto absolute top-0 left-0 transition-transform duration-[6000ms] ease-in-out group-hover:-translate-y-[calc(100%-240px)] md:group-hover:-translate-y-[calc(100%-320px)] lg:group-hover:-translate-y-[calc(100%-400px)]"
                  style={{ objectPosition: 'top' }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 pointer-events-none border-b border-white/5 shadow-inner" />
              </div>

              {/* Persistent Project Details */}
              <div className="p-8 lg:p-10 flex-grow flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-brand-primary text-xs font-bold uppercase tracking-widest">{project.category}</span>
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-primary/40" />
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-primary/20" />
                  </div>
                </div>
                
                <h3 className="text-2xl lg:text-3xl font-bold font-display mb-4 group-hover:text-brand-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-white/60 mb-8 leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                
                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                  <a 
                    href={project.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-primary py-2.5 px-6 text-sm flex items-center gap-2 group/btn"
                  >
                    View Live Site 
                    <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                  
                  <span className="text-xs text-white/30 font-mono hidden sm:block">
                    {project.url.replace('https://', '')}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Pricing Section */}
      <SectionWrapper id="pricing">
        <SectionHeader 
          smallTitle="PRICING"
          title="Affordable WordPress Solutions"
          centered
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {PRICING_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`p-10 rounded-[2.5rem] flex flex-col ${
                pkg.popular ? "bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 border-2 border-brand-primary" : "glass-card"
              }`}
            >
              {pkg.popular && (
                <span className="bg-brand-primary text-white text-xs font-bold px-4 py-1 rounded-full w-fit mb-6">MOST POPULAR</span>
              )}
              <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold font-display">${pkg.price}</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-white/70">
                    <CheckCircle2 className="w-5 h-5 text-brand-primary flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mb-6 text-sm text-white/40">Delivery: {pkg.delivery}</div>
              <button className={`w-full py-4 rounded-2xl font-bold transition-all ${
                pkg.popular ? "bg-brand-primary hover:bg-brand-secondary text-white" : "border border-brand-primary/30 hover:border-brand-primary text-brand-primary"
              }`}>
                Choose {pkg.name}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Extra Services Grid */}
        <div className="glass-card p-10 md:p-16 rounded-[3rem] border-brand-primary/10">
          <h3 className="text-3xl font-bold font-display mb-10 text-center">Extra Services</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXTRA_SERVICES.map((service) => (
              <div key={service} className="flex items-center gap-3 group">
                <div className="w-2 h-2 rounded-full bg-brand-primary transition-all group-hover:scale-150" />
                <span className="text-white/70 group-hover:text-white transition-colors">{service}</span>
              </div>
            ))}
          </div>
          <p className="mt-16 text-center text-white/50 bg-white/5 py-4 px-8 rounded-full border border-white/5 w-fit mx-auto">
            Need a custom website or special functionality? <a href="#contact" className="text-brand-primary font-bold hover:underline">Contact me for a custom quote.</a>
          </p>
        </div>
      </SectionWrapper>

      {/* Contact Section */}
      <SectionWrapper id="contact" className="bg-surface/30">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <SectionHeader 
              smallTitle="CONTACT"
              title="Let’s work together"
              subtitle="Have a project in mind? Let’s talk and create something amazing together."
            />
            <div className="space-y-8 mt-12">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-all">
                  <Mail className="w-6 h-6 text-brand-primary group-hover:text-white" />
                </div>
                <div>
                  <div className="text-white/40 text-sm uppercase tracking-wider mb-1">Email Me</div>
                  <div className="text-xl font-semibold">{CONTACT_INFO.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-all">
                  <Phone className="w-6 h-6 text-brand-primary group-hover:text-white" />
                </div>
                <div>
                  <div className="text-white/40 text-sm uppercase tracking-wider mb-1">Call / WhatsApp</div>
                  <div className="text-xl font-semibold">{CONTACT_INFO.phone}</div>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-all">
                  <MapPin className="w-6 h-6 text-brand-primary group-hover:text-white" />
                </div>
                <div>
                  <div className="text-white/40 text-sm uppercase tracking-wider mb-1">Location</div>
                  <div className="text-xl font-semibold">{CONTACT_INFO.location}</div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 md:p-14 rounded-[3rem]"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-white/50 mb-2 px-1">Your Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-brand-primary transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/50 mb-2 px-1">Your Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-brand-primary transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-white/50 mb-2 px-1">Your Message</label>
                <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-brand-primary transition-colors resize-none" placeholder="Hey! I have a project..." />
              </div>
              <button className="btn-primary w-full py-5 text-lg">
                Send Message <Send className="w-5 h-5 ml-2" />
              </button>
            </form>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/8801351984261"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[60] group flex items-center"
      >
        <span className="bg-bg-deep/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-white text-sm font-medium mr-3 opacity-0 translate-x-4 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          Chat on WhatsApp
        </span>
        <div className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-[0_10px_30px_#25d36640] transition-all hover:scale-110 active:scale-95 group-active:translate-y-1 relative">
          <Send className="w-8 h-8 rotate-[-10deg]" />
          {/* Pulse Effect */}
          <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />
        </div>
      </a>

      {/* Footer */}
      <footer className="py-16 border-t border-white/10 bg-bg-deep relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-12">
            <div className="text-center md:text-left">
              <a href="#home" className="text-2xl font-bold font-display tracking-tight mb-4 block">
                Md Ayan <span className="text-brand-primary">Alam</span>
              </a>
              <p className="text-white/40 max-w-sm">
                Creating high-performing WordPress solutions for forward-thinking brands and businesses.
              </p>
            </div>
            
            <div className="flex items-center gap-6">
              {[
                { icon: Facebook, href: "https://www.facebook.com/wpdeveloper75" },
                { icon: Instagram, href: "https://www.instagram.com/developer_ayan27/?__pwa=1" },
                { icon: MessageCircle, href: "https://wa.me/8801351984261" },
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-brand-primary hover:bg-brand-primary/5 hover:border-brand-primary/20 transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-white/40 text-sm">
              © 2024 Md Ayan Alam. All Rights Reserved.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-white/20 hover:text-brand-primary text-xs transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/20 hover:text-brand-primary text-xs transition-colors">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

