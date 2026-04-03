import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Eye, 
  Upload, 
  Brain, 
  Activity, 
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  Globe
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import NeuralBackground from '@/components/NeuralBackground';
import ScrollReveal from '@/components/ScrollReveal';

// Hero Section
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <NeuralBackground />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <Sparkles className="w-4 h-4 text-electric-blue" />
            <span className="text-sm text-white/80">AI-Powered Healthcare Technology</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
            <span className="text-gradient">Retinal A-eye</span>
            <span className="text-electric-cyan">™</span>
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-white/80 mb-4"
          >
            AI-Powered Retinal Disease Detection
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-white/60 max-w-2xl mx-auto mb-12"
          >
            Detect retinal diseases instantly using advanced deep learning models 
            trained on retinal fundus images. Early detection saves vision.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/demo">
              <Button
                size="lg"
                className="btn-glow bg-electric-blue hover:bg-electric-blue/80 text-navy-900 font-semibold px-8 py-6 text-lg"
              >
                Try Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 hover:bg-white/10 text-white px-8 py-6 text-lg"
              >
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </motion.div>
        
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2"
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-electric-blue" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Problem Section
function ProblemSection() {
  const stats = [
    { value: '2.2B', label: 'People with vision impairment worldwide' },
    { value: '50%', label: 'Cases could be prevented with early detection' },
    { value: '90%', label: 'Of blindness cases are in low-income regions' },
  ];

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              The <span className="text-gradient">Challenge</span>
            </h2>
            <p className="text-lg text-white/60 max-w-3xl mx-auto">
              Millions of people worldwide suffer from retinal diseases that may lead to 
              irreversible vision loss. Early diagnosis often requires specialist ophthalmologists 
              and expensive clinical equipment.
            </p>
          </div>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 0.1}>
              <div className="glass rounded-2xl p-8 text-center card-hover">
                <p className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                  {stat.value}
                </p>
                <p className="text-white/60">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        
        <ScrollReveal delay={0.3}>
          <div className="glass-strong rounded-2xl p-8 text-center">
            <p className="text-xl text-white/80">
              AI-assisted screening can help detect potential abnormalities earlier and 
              expand access to eye health diagnostics, especially in underserved regions.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// How It Works Section
function HowItWorksSection() {
  const steps = [
    {
      icon: Upload,
      title: 'Upload Fundus Image',
      description: 'Upload a retinal fundus image through our secure interface',
    },
    {
      icon: Eye,
      title: 'AI Analyzes Structures',
      description: 'Our AI examines blood vessels, optic disc, and retinal patterns',
    },
    {
      icon: Brain,
      title: 'Deep Learning Detection',
      description: 'Advanced neural networks identify disease patterns',
    },
    {
      icon: Activity,
      title: 'Prediction Generated',
      description: 'Receive instant results with confidence scores and recommendations',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              How It <span className="text-gradient">Works</span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Our AI system analyzes retinal images in seconds, providing 
              accurate disease detection and recommendations.
            </p>
          </div>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <ScrollReveal key={step.title} delay={index * 0.15}>
              <div className="relative">
                <div className="glass rounded-2xl p-6 h-full card-hover">
                  <div className="w-14 h-14 rounded-xl bg-electric-blue/20 flex items-center justify-center mb-4">
                    <step.icon className="w-7 h-7 text-electric-blue" />
                  </div>
                  <div className="text-electric-blue text-sm font-medium mb-2">
                    Step {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-white/60 text-sm">{step.description}</p>
                </div>
                
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-electric-blue/50 to-transparent" />
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// Diseases Section
function DiseasesSection() {
  const diseases = [
    {
      name: 'Diabetic Retinopathy',
      description: 'A complication of diabetes that damages retinal blood vessels, potentially leading to vision loss.',
      features: ['Microaneurysms', 'Retinal hemorrhages', 'Hard exudates'],
      color: 'from-red-500/20 to-orange-500/20',
    },
    {
      name: 'Glaucoma',
      description: 'A group of eye conditions that damage the optic nerve, often caused by abnormally high pressure.',
      features: ['Increased cup-to-disc ratio', 'Optic nerve damage', 'Vision field loss'],
      color: 'from-yellow-500/20 to-amber-500/20',
    },
    {
      name: 'Retinitis Pigmentosa',
      description: 'A genetic disorder that causes breakdown and loss of cells in the retina.',
      features: ['Bone-spicule pigmentation', 'Narrowed vessels', 'Night blindness'],
      color: 'from-purple-500/20 to-pink-500/20',
    },
    {
      name: 'Normal Retina',
      description: 'Healthy retinal structure with normal blood vessels and optic disc appearance.',
      features: ['Clear optic disc', 'Healthy vessels', 'No abnormalities'],
      color: 'from-green-500/20 to-emerald-500/20',
    },
  ];

  return (
    <section id="diseases" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Detectable <span className="text-gradient">Conditions</span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Our AI model is trained to identify various retinal conditions 
              with high accuracy and confidence.
            </p>
          </div>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {diseases.map((disease, index) => (
            <ScrollReveal key={disease.name} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                className={`glass rounded-2xl p-6 overflow-hidden relative group`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${disease.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className="relative z-10">
                  <h3 className="text-xl font-semibold mb-3">{disease.name}</h3>
                  <p className="text-white/60 mb-4">{disease.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {disease.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1 rounded-full bg-white/5 text-white/70 text-xs"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// Technology Section
function TechnologySection() {
  const technologies = [
    {
      icon: Brain,
      title: 'Deep Learning',
      description: 'State-of-the-art neural networks trained on thousands of retinal images',
    },
    {
      icon: Zap,
      title: 'EfficientNet Architecture',
      description: 'Optimized CNN architecture for accurate and efficient image classification',
    },
    {
      icon: Eye,
      title: 'Computer Vision',
      description: 'Advanced image processing techniques for retinal structure analysis',
    },
    {
      icon: Activity,
      title: 'Medical Image Analysis',
      description: 'Specialized algorithms for healthcare diagnostic imaging',
    },
    {
      icon: Shield,
      title: 'AI-assisted Screening',
      description: 'Support tool for healthcare professionals, not a replacement',
    },
    {
      icon: Globe,
      title: 'Accessible Healthcare',
      description: 'Bringing eye health screening to underserved regions',
    },
  ];

  return (
    <section id="technology" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Our <span className="text-gradient">Technology</span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Built on cutting-edge AI research and medical expertise to deliver 
              accurate and reliable retinal disease detection.
            </p>
          </div>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech, index) => (
            <ScrollReveal key={tech.title} delay={index * 0.1}>
              <div className="glass rounded-2xl p-6 card-hover h-full">
                <div className="w-12 h-12 rounded-lg bg-electric-blue/20 flex items-center justify-center mb-4">
                  <tech.icon className="w-6 h-6 text-electric-blue" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{tech.title}</h3>
                <p className="text-white/60 text-sm">{tech.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// Benefits Section
function BenefitsSection() {
  const benefits = [
    {
      icon: Zap,
      title: 'Instant Results',
      description: 'Get AI-powered analysis in seconds, not days',
    },
    {
      icon: Shield,
      title: 'High Accuracy',
      description: 'Trained on thousands of verified medical images',
    },
    {
      icon: Globe,
      title: 'Accessible',
      description: 'Available anywhere with internet connection',
    },
    {
      icon: CheckCircle2,
      title: 'Easy to Use',
      description: 'Simple upload interface, no technical expertise needed',
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="glass-strong rounded-3xl p-8 md:p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                AI Screening <span className="text-gradient">Benefits</span>
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Our AI-powered screening system offers numerous advantages for 
                healthcare providers and patients alike.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-14 h-14 rounded-xl bg-electric-blue/20 flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-7 h-7 text-electric-blue" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-white/60 text-sm">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <div className="relative">
            <div className="absolute inset-0 bg-electric-blue/20 blur-3xl rounded-full" />
            <div className="relative glass-strong rounded-3xl p-12">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Experience the AI Screening <span className="text-gradient">Demo</span>
              </h2>
              <p className="text-lg text-white/60 mb-8 max-w-xl mx-auto">
                Try our AI-powered retinal disease detection system and see how 
                it can help identify potential eye conditions.
              </p>
              <Link to="/demo">
                <Button
                  size="lg"
                  className="btn-glow bg-electric-blue hover:bg-electric-blue/80 text-navy-900 font-semibold px-8 py-6 text-lg"
                >
                  Try Demo
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// Contact CTA Section
function ContactCTASection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get <span className="text-gradient">Started?</span>
            </h2>
            <p className="text-lg text-white/60 mb-8 max-w-xl mx-auto">
              Contact us to learn more about how Retinal A-eye can help your 
              healthcare organization.
            </p>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-electric-blue/50 text-electric-blue hover:bg-electric-blue/10 px-8 py-6 text-lg"
              >
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// Main Landing Page
export default function LandingPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <DiseasesSection />
      <TechnologySection />
      <BenefitsSection />
      <CTASection />
      <ContactCTASection />
    </motion.div>
  );
}
