import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, Mail, Github, Twitter, Linkedin } from 'lucide-react';

const footerLinks = [
  { name: 'Home', href: '/' },
  { name: 'Technology', href: '/#technology' },
  { name: 'Diseases', href: '/#diseases' },
  { name: 'Demo', href: '/demo' },
  { name: 'Contact', href: '/contact' },
];

const socialLinks = [
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'GitHub', icon: Github, href: '#' },
  { name: 'Email', icon: Mail, href: 'mailto:contact@retinalaeye.com' },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-navy-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Eye className="w-6 h-6 text-electric-blue" />
              <span className="text-lg font-bold text-gradient">Retinal A-eye</span>
            </Link>
            <p className="text-white/60 text-sm max-w-md mb-6">
              AI-powered retinal disease detection system using advanced deep learning 
              models trained on retinal fundus images. Early detection saves vision.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-white/60 hover:text-electric-blue hover:bg-electric-blue/10 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/60 hover:text-electric-blue text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-white/60">
              <li>contact@retinalaeye.com</li>
              <li>+91xxxxxxxxxx</li>
              <li>123</li>
              <li>CUJ</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} Retinal A-eye. All rights reserved.
          </p>
          <p className="text-white/40 text-sm text-center md:text-right">
            This AI system is for educational and screening purposes only.{' '}
            <span className="text-electric-blue/60">Not a medical diagnosis.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
