import React from 'react';
import { motion } from 'framer-motion';
import { FaTwitter, FaLinkedin, FaGithub, FaInstagram, FaApple, FaAndroid } from 'react-icons/fa';

const Footer: React.FC = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <footer className="bg-gradient-to-r from-[#003366] to-[#007BFF] text-white">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold">AppFusion</h3>
            <p className="text-blue-100">
              Développement d'applications mobiles multiplateformes de haute qualité pour iOS et Android.
            </p>
            <div className="flex space-x-4 pt-2">
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.2, rotate: 5 }} 
                className="hover:text-blue-300"
              >
                <FaTwitter size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.2, rotate: 5 }} 
                className="hover:text-blue-300"
              >
                <FaLinkedin size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.2, rotate: 5 }} 
                className="hover:text-blue-300"
              >
                <FaGithub size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.2, rotate: 5 }} 
                className="hover:text-blue-300"
              >
                <FaInstagram size={20} />
              </motion.a>
            </div>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold">Solutions</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition-colors">
                  Applications iOS
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition-colors">
                  Applications Android
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition-colors">
                  Développement multiplateforme
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition-colors">
                  Intégration API
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition-colors">
                  Design UX/UI mobile
                </a>
              </li>
            </ul>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold">Ressources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition-colors">
                  Documentation technique
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition-colors">
                  Tutoriels
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition-colors">
                  Blog technique
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition-colors">
                  Études de cas
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold">Contact</h3>
            <p className="text-blue-100">
              Besoin d'information sur nos services de développement mobile?
            </p>
            <a 
              href="mailto:contact@appfusion.fr" 
              className="text-white font-medium hover:underline block"
            >
              contact@appfusion.fr
            </a>
            <div className="flex items-center space-x-3 mt-4">
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2 bg-black text-white px-3 py-2 rounded-md"
              >
                <FaApple size={18} />
                <span>App Store</span>
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2 bg-green-600 text-white px-3 py-2 rounded-md"
              >
                <FaAndroid size={18} />
                <span>Play Store</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="border-t border-blue-400/30 mt-12 pt-6 text-center text-sm text-blue-100"
        >
          <p>&copy; {new Date().getFullYear()} AppFusion. Tous droits réservés.</p>
          <div className="flex justify-center space-x-4 mt-2">
            <a href="#" className="hover:text-white hover:underline">Mentions légales</a>
            <a href="#" className="hover:text-white hover:underline">Politique de confidentialité</a>
            <a href="#" className="hover:text-white hover:underline">Conditions d'utilisation</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
