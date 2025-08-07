import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaUserShield, FaDesktop, FaCode, FaMobile, FaSyncAlt, FaDatabase } from 'react-icons/fa';

const Features: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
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
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  const features = [
    {
      icon: <FaUserShield className="text-4xl text-[#007BFF]" />,
      title: "Authentification Sécurisée",
      description: "Connexion utilisateur via email ou réseaux sociaux avec JWT pour une sécurité optimale.",
    },
    {
      icon: <FaDesktop className="text-4xl text-[#007BFF]" />,
      title: "Interface Utilisateur Fidèle",
      description: "Reproduction exacte de votre application web existante pour une expérience utilisateur cohérente.",
    },
    {
      icon: <FaCode className="text-4xl text-[#007BFF]" />,
      title: "Développement Multiplateforme",
      description: "Applications natives pour iOS et Android développées avec les technologies les plus performantes.",
    },
    {
      icon: <FaDatabase className="text-4xl text-[#007BFF]" />,
      title: "Intégration API Fluide",
      description: "Communication parfaite avec votre API existante pour récupérer et gérer vos données.",
    },
    {
      icon: <FaSyncAlt className="text-4xl text-[#007BFF]" />,
      title: "Synchronisation en Temps Réel",
      description: "Mise à jour instantanée des données entre l'application mobile et votre système existant.",
    },
    {
      icon: <FaMobile className="text-4xl text-[#007BFF]" />,
      title: "Design Responsive Adaptatif",
      description: "Interface optimisée pour tous les formats d'écrans de smartphones et tablettes.",
    },
  ];

  return (
    <section id="fonctionnalites" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Fonctionnalités Principales</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Notre plateforme de développement mobile transforme votre application web en application mobile 
            native avec toutes les fonctionnalités essentielles.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 group"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <div className="p-4 bg-blue-50 rounded-lg inline-block mb-4 group-hover:bg-blue-100 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#007BFF] text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl hover:bg-[#0056b3] transition-all"
          >
            Explorer Toutes Les Fonctionnalités
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
