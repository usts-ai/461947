import React from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaPencilAlt, FaCode, FaRocket, FaMobileAlt, FaCogs } from 'react-icons/fa';

const Process: React.FC = () => {
  const steps = [
    {
      icon: <FaSearch />,
      color: 'bg-blue-500',
      title: 'Analyse des Exigences',
      description: 'Recueil des besoins utilisateur et examen des fonctionnalités de votre application web existante.'
    },
    {
      icon: <FaPencilAlt />,
      color: 'bg-purple-500',
      title: 'Conception & Prototype',
      description: 'Création de maquettes et prototypes de l'interface utilisateur, validation auprès des parties prenantes.'
    },
    {
      icon: <FaCode />,
      color: 'bg-green-500',
      title: 'Développement',
      description: 'Développement de l'application mobile en utilisant les technologies adaptées à votre projet.'
    },
    {
      icon: <FaCogs />,
      color: 'bg-orange-500',
      title: 'Intégration API',
      description: 'Intégration de votre API existante pour la gestion des données et des fonctionnalités.'
    },
    {
      icon: <FaMobileAlt />,
      color: 'bg-red-500',
      title: 'Tests & Validation',
      description: 'Tests approfondis sur différents appareils pour garantir une expérience utilisateur optimale.'
    },
    {
      icon: <FaRocket />,
      color: 'bg-indigo-500',
      title: 'Déploiement',
      description: 'Publication de votre application sur l'App Store et le Google Play Store pour atteindre votre audience.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="process" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Notre Processus</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nous suivons une méthodologie éprouvée pour transformer votre application web
            en une application mobile performante et élégante.
          </p>
        </motion.div>
        
        <motion.div 
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gray-200 transform -translate-x-1/2"></div>
          
          {/* Timeline Items */}
          <div className="space-y-16 md:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="relative md:grid md:grid-cols-2 md:gap-8 md:items-center"
                variants={itemVariants}
              >
                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-1/2 top-8 w-6 h-6 rounded-full bg-white border-4 border-[#007BFF] transform -translate-x-1/2 z-10"></div>
                
                {/* Left or Right Content based on index */}
                <div className={`md:contents`}>
                  <div className={`bg-white p-6 rounded-xl shadow-lg border border-gray-100 ${index % 2 === 0 ? 'md:mr-8' : 'md:order-1 md:ml-8'}`}>
                    <div className={`${step.color} text-white p-3 rounded-full w-12 h-12 flex items-center justify-center text-xl mb-4`}>
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-800">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                  <div className={`hidden md:block ${index % 2 === 0 ? 'md:order-1' : ''}`}></div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-gray-800">Prêt à démarrer votre projet mobile ?</h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#007BFF] text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl hover:bg-blue-600 transition-all"
          >
            Obtenir un Devis Gratuit
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
