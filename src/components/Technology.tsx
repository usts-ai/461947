import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNode, FaPython, FaDatabase, FaMobileAlt, FaCloudUploadAlt } from 'react-icons/fa';

const Technology: React.FC = () => {
  const technologies = [
    {
      name: 'React Native',
      icon: <FaReact className="text-4xl" />,
      color: 'bg-blue-500',
      description: 'Framework multiplateforme pour construire des applications natives performantes'
    },
    {
      name: 'Swift / Kotlin',
      icon: <FaMobileAlt className="text-4xl" />,
      color: 'bg-orange-500',
      description: 'Langages natifs pour iOS et Android offrant des performances optimales'
    },
    {
      name: 'Node.js / Python',
      icon: <FaNode className="text-4xl" />,
      color: 'bg-green-500',
      description: 'Backend robuste pour gérer les requêtes API et le traitement des données'
    },
    {
      name: 'MongoDB / PostgreSQL',
      icon: <FaDatabase className="text-4xl" />,
      color: 'bg-purple-500',
      description: 'Solutions de base de données flexibles adaptées à vos besoins spécifiques'
    },
    {
      name: 'API REST',
      icon: <FaCloudUploadAlt className="text-4xl" />,
      color: 'bg-red-500',
      description: 'Communication fluide entre votre application mobile et vos services existants'
    },
    {
      name: 'Base44',
      icon: <FaPython className="text-4xl" />,
      color: 'bg-indigo-500',
      description: 'Intégration parfaite avec votre application web existante développée sur Base44'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    },
  };

  return (
    <section id="technologie" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Stack Technique</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Notre équipe utilise les technologies les plus performantes et modernes pour développer
            votre application mobile avec une qualité exceptionnelle.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg group"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <div className={`h-3 ${tech.color}`}></div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className={`${tech.color} bg-opacity-20 p-3 rounded-lg text-white mr-4`}>
                    {tech.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{tech.name}</h3>
                </div>
                <p className="text-gray-600">{tech.description}</p>
              </div>
              
              <div className="px-6 pb-6">
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <motion.div 
                    className={`h-1.5 rounded-full ${tech.color}`}
                    initial={{ width: '0%' }}
                    whileInView={{ width: `${75 + Math.random() * 25}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 1 }}
                  ></motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-16 text-center bg-white p-8 rounded-xl shadow-lg border border-gray-100 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold mb-4 text-gray-800">Architecture Optimisée</h3>
          <p className="text-gray-600 mb-6">
            Notre architecture technique est conçue pour offrir des performances exceptionnelles, une maintenance facilitée
            et une évolutivité sans limite pour accompagner la croissance de votre application.
          </p>
          
          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="flex flex-wrap justify-center gap-4">
              {['JWT Auth', 'API Caching', 'Push Notifications', 'Offline Mode', 'Analytics'].map((feature, idx) => (
                <motion.div 
                  key={idx}
                  className="bg-[#007BFF] text-white px-4 py-2 rounded-full text-sm"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {feature}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Technology;
