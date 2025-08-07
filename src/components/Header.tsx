import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes, FaMobileAlt, FaApple, FaAndroid } from 'react-icons/fa';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#007BFF]/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <div className="flex items-center gap-2">
              <FaMobileAlt className="text-2xl md:text-3xl text-white" />
              <span className="font-bold text-xl md:text-2xl text-white">AppFusion</span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.nav
            className="hidden md:flex items-center space-x-8"
            initial="hidden"
            animate="visible"
            variants={navVariants}
          >
            <motion.a
              href="#fonctionnalites"
              className="text-white hover:text-blue-200 transition-colors font-medium"
              variants={itemVariants}
            >
              Fonctionnalités
            </motion.a>
            <motion.a
              href="#technologie"
              className="text-white hover:text-blue-200 transition-colors font-medium"
              variants={itemVariants}
            >
              Technologie
            </motion.a>
            <motion.a
              href="#process"
              className="text-white hover:text-blue-200 transition-colors font-medium"
              variants={itemVariants}
            >
              Processus
            </motion.a>
            <motion.a
              href="#contact"
              className="text-white hover:text-blue-200 transition-colors font-medium"
              variants={itemVariants}
            >
              Contact
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-[#007BFF] font-bold py-2 px-6 rounded-full shadow-lg hover:shadow-xl transition-all"
              variants={itemVariants}
            >
              Démarrer un projet
            </motion.button>
          </motion.nav>

          {/* Mobile Navigation Button */}
          <div className="md:hidden">
            <button
              className="text-white p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Menu"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className={`md:hidden ${isOpen ? 'block' : 'hidden'}`}
        initial={{ opacity: 0, height: 0 }}
        animate={{
          opacity: isOpen ? 1 : 0,
          height: isOpen ? 'auto' : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="bg-[#007BFF] shadow-lg px-4 py-5 mt-2">
          <div className="flex flex-col space-y-4">
            <a
              href="#fonctionnalites"
              className="text-white hover:text-blue-200 transition-colors font-medium py-2 px-4 rounded-md hover:bg-blue-600"
              onClick={() => setIsOpen(false)}
            >
              Fonctionnalités
            </a>
            <a
              href="#technologie"
              className="text-white hover:text-blue-200 transition-colors font-medium py-2 px-4 rounded-md hover:bg-blue-600"
              onClick={() => setIsOpen(false)}
            >
              Technologie
            </a>
            <a
              href="#process"
              className="text-white hover:text-blue-200 transition-colors font-medium py-2 px-4 rounded-md hover:bg-blue-600"
              onClick={() => setIsOpen(false)}
            >
              Processus
            </a>
            <a
              href="#contact"
              className="text-white hover:text-blue-200 transition-colors font-medium py-2 px-4 rounded-md hover:bg-blue-600"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
            <button
              className="bg-white text-[#007BFF] font-bold py-2 px-6 rounded-full shadow-md hover:shadow-xl transition-all"
              onClick={() => setIsOpen(false)}
            >
              Démarrer un projet
            </button>
          </div>
        </div>
      </motion.div>
    </header>
  );
};

export default Header;
