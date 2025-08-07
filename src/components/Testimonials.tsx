import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Marie Dubois",
      company: "Startify",
      position: "CEO",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 5,
      text: "L'équipe d'AppFusion a transformé notre application web en une application mobile exceptionnelle. Nos utilisateurs adorent la fluidité et l'expérience utilisateur cohérente entre nos plateformes."
    },
    {
      id: 2,
      name: "Thomas Martin",
      company: "TechInnov",
      position: "CTO",
      image: "https://images.pexels.com/photos/3778603/pexels-photo-3778603.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 5,
      text: "Le développement de notre application mobile multiplateforme a dépassé nos attentes. La communication avec l'équipe était parfaite, et le résultat final est impressionnant de qualité."
    },
    {
      id: 3,
      name: "Sophie Bernard",
      company: "E-Market Solutions",
      position: "Directrice Marketing",
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 5,
      text: "Depuis le lancement de notre application mobile développée par AppFusion, nous avons constaté une augmentation de 40% de notre engagement utilisateur. Un investissement qui en valait vraiment la peine."
    },
    {
      id: 4,
      name: "Laurent Dupont",
      company: "MobiSolutions",
      position: "Chef de Produit",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 4,
      text: "La transition de notre application web vers mobile a été très fluide grâce à l'expertise d'AppFusion. Leur capacité à reproduire fidèlement notre interface utilisateur tout en optimisant l'expérience mobile a été cruciale pour notre succès."
    }
  ];

  const handlePrev = () => {
    setActiveIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Témoignages Clients</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez ce que nos clients disent de nos services de développement d'applications mobiles multiplateforme.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Testimonial Cards */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out" 
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <motion.div 
                  key={testimonial.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="min-w-full px-4"
                >
                  <div className="bg-white rounded-xl shadow-xl p-8 border border-gray-100 relative">
                    <FaQuoteLeft className="text-[#007BFF]/10 text-6xl absolute top-6 left-6" />
                    
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                      <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name}
                          className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg"
                        />
                      </div>
                      
                      <div className="flex-1 relative z-10">
                        <div className="flex text-yellow-400 mb-4">
                          {[...Array(5)].map((_, i) => (
                            <FaStar 
                              key={i} 
                              className={i < testimonial.rating ? "text-yellow-400" : "text-gray-300"} 
                            />
                          ))}
                        </div>
                        
                        <blockquote className="text-lg md:text-xl text-gray-700 italic mb-6">
                          "{testimonial.text}"
                        </blockquote>
                        
                        <div>
                          <p className="font-bold text-gray-800">{testimonial.name}</p>
                          <p className="text-gray-600">{testimonial.position}, {testimonial.company}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Navigation Arrows */}
          <div className="flex justify-between absolute top-1/2 left-0 right-0 transform -translate-y-1/2 z-10 px-2 md:px-6">
            <motion.button
              onClick={handlePrev}
              className="bg-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center text-gray-800 hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </motion.button>
            
            <motion.button
              onClick={handleNext}
              className="bg-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center text-gray-800 hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </motion.button>
          </div>
          
          {/* Dots */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  activeIndex === index ? 'bg-[#007BFF]' : 'bg-gray-300'
                }`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
