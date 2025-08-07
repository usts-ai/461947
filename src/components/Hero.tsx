import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaApple, FaAndroid } from 'react-icons/fa';

const Hero: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.17, 0.67, 0.83, 0.97],
      },
    },
  };

  const floatingPhone = {
    y: [0, -15, 0],
    rotateZ: [0, 2, 0],
    transition: {
      duration: 5,
      ease: 'easeInOut',
      times: [0, 0.5, 1],
      repeat: Infinity,
      repeatType: 'mirror',
    },
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] overflow-hidden">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#007BFF]/20 to-[#7B1FA2]/20"></div>

      {/* Animated Circles */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-[#40E0D0]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#7B1FA2]/10 rounded-full blur-3xl"></div>
      <motion.div 
        className="absolute -top-20 -right-20 w-72 h-72 bg-[#40E0D0]/10 rounded-full blur-2xl"
        animate={{
          x: [0, 30, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      ></motion.div>

      {/* Content */}
      <div className="container mx-auto px-4 py-20 md:py-32 flex flex-col md:flex-row items-center justify-between relative z-10">
        {/* Left Text Section */}
        <motion.div 
          ref={ref}
          className="w-full md:w-1/2 text-white space-y-6 mb-12 md:mb-0"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
            variants={itemVariants}
          >
            Transformez votre vision en applications mobiles exceptionnelles
          </motion.h1>
          <motion.p 
            className="text-xl text-blue-100 max-w-lg"
            variants={itemVariants}
          >
            Développement sur mesure d'applications iOS et Android hautement performantes qui reproduisent fidèlement votre application web existante.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 pt-4"
            variants={itemVariants}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-[#007BFF] font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center"
            >
              Démarrer votre projet
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white/10 transition-all flex items-center justify-center"
            >
              Découvrir nos services
            </motion.button>
          </motion.div>
          
          <motion.div 
            className="flex flex-wrap gap-6 pt-2"
            variants={itemVariants}
          >
            <div className="flex items-center">
              <span className="text-blue-100 mr-2">Disponible sur</span>
              <FaApple className="text-white text-2xl mx-1" />
              <FaAndroid className="text-white text-2xl mx-1" />
            </div>
            <div className="flex items-center gap-2">
              <div className="flex">
                <div className="w-2.5 h-2.5 bg-green-400 rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-yellow-400 rounded-full -ml-1"></div>
                <div className="w-2.5 h-2.5 bg-red-400 rounded-full -ml-1"></div>
              </div>
              <span className="text-blue-100">Intégration API native</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Image Section */}
        <motion.div 
          className="w-full md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="relative">
            {/* Floating Phone */}
            <motion.div 
              className="relative z-20"
              animate={floatingPhone}
            >
              <img 
                src="https://images.pexels.com/photos/3585089/pexels-photo-3585089.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Application mobile sur smartphone" 
                className="w-64 md:w-72 h-auto rounded-3xl shadow-2xl border-4 border-white/20"
              />
              
              {/* App UI overlay */}
              <div className="absolute inset-0 flex flex-col bg-black/50 rounded-3xl p-4">
                <div className="flex justify-between items-center mb-2">
                  <div className="bg-white/20 w-24 h-3 rounded-full"></div>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-white/40 rounded-full"></div>
                    <div className="w-2 h-2 bg-white/40 rounded-full"></div>
                  </div>
                </div>
                <div className="flex-1 flex flex-col space-y-2">
                  <div className="bg-white/10 h-10 rounded-lg"></div>
                  <div className="bg-[#007BFF]/70 h-24 rounded-lg"></div>
                  <div className="flex space-x-2">
                    <div className="bg-white/10 h-16 rounded-lg w-1/2"></div>
                    <div className="bg-white/10 h-16 rounded-lg w-1/2"></div>
                  </div>
                  <div className="bg-white/10 h-32 rounded-lg"></div>
                </div>
                <div className="mt-auto pt-2 flex justify-around">
                  <div className="bg-white/20 w-10 h-10 rounded-full"></div>
                  <div className="bg-[#007BFF]/70 w-10 h-10 rounded-full"></div>
                  <div className="bg-white/20 w-10 h-10 rounded-full"></div>
                  <div className="bg-white/20 w-10 h-10 rounded-full"></div>
                </div>
              </div>
            </motion.div>

            {/* Background Elements */}
            <motion.div 
              className="absolute -top-5 -left-5 w-32 h-32 bg-[#40E0D0]/30 rounded-full blur-xl z-10"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.3, 0.5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            ></motion.div>
            
            <motion.div 
              className="absolute bottom-10 -right-5 w-24 h-24 bg-[#7B1FA2]/30 rounded-full blur-xl z-10"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatType: "reverse",
                delay: 1,
              }}
            ></motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <span className="text-sm mb-2">Découvrir</span>
        <motion.div
          className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1"
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
          transition={{
            repeat: Infinity,
            repeatType: "reverse",
            duration: 1.5,
          }}
        >
          <motion.div
            className="w-1.5 h-3 bg-white rounded-full"
            animate={{ y: [0, 10, 0] }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
