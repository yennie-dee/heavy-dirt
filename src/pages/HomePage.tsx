import React, { useState, useEffect } from 'react';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BrutalButton, BrutalCard } from '@/components/BrutalistUI';
const services = [
  "LAND CLEARING", "STUMP GRINDING", "CULVERTS", "GRADING", "EXCAVATION", "DEMOLITION", "SITE PREP", "TRENCHING"
];
const rotatingWords = ["Earth", "Dirt", "Trees", "Stumps", "Debris", "Boulders", "Brush", "Rubble", "Fences", "Culverts"];
const RotatingWord = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2000); // Change word every 2 seconds
    return () => clearInterval(interval);
  }, []);
  return (
    <span className="text-[#FF4500] inline-block relative">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="inline-block"
        >
          {rotatingWords[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
const Marquee = () => {
  const marqueeVariants: Variants = {
    animate: {
      x: [0, -1035],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 20,
          ease: "linear",
        },
      },
    },
  };
  return (
    <div className="w-full overflow-x-hidden py-4 bg-black text-[#F0F0F0] border-y-4 border-[#FF4500]">
      <motion.div
        className="flex whitespace-nowrap"
        variants={marqueeVariants}
        animate="animate"
      >
        {[...services, ...services].map((service, index) => (
          <span key={index} className="text-2xl font-black uppercase mx-8 tracking-tighter">
            {service}
          </span>
        ))}
      </motion.div>
    </div>
  );
};
export function HomePage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-[#F0F0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-48 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-6xl sm:text-8xl lg:text-9xl font-black uppercase tracking-tighter"
          >
            We Work <RotatingWord />
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 max-w-3xl mx-auto text-xl md:text-2xl font-medium"
          >
            Heavy Dirt Work provides heavy machinery services for any job, big or small. If you need it cleared, graded, or dug, we're the ones to call.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12"
          >
            <BrutalButton asChild size="lg">
              <Link to="/contact">
                Get A Free Quote <ArrowRight className="ml-4 h-8 w-8" />
              </Link>
            </BrutalButton>
          </motion.div>
        </div>
      </section>
      <Marquee />
      {/* About Section */}
      <section className="bg-[#F0F0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">
                Honest Work, <br />Heavy Machinery.
              </h2>
              <p className="mt-6 text-lg font-medium">
                Meet Glenn. With years of experience and a fleet of powerful equipment, he can tackle any land-clearing or excavation project you throw at him. No nonsense, just results.
              </p>
              <BrutalButton asChild className="mt-8">
                <Link to="/services">See What We Can Do</Link>
              </BrutalButton>
            </div>
            <BrutalCard>
              <img
                src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2070&auto=format&fit=crop"
                alt="Thick forest of trees"
                className="w-full h-auto object-cover border-4 border-black"
              />
            </BrutalCard>
          </div>
        </div>
      </section>
      {/* Testimonial Section */}
      <section className="bg-black text-[#F0F0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-center text-[#F0F0F0]">
            Don't Just Take Our Word
          </h2>
          <div className="mt-16 max-w-3xl mx-auto">
            <BrutalCard className="bg-black border-[#F0F0F0]">
              <blockquote className="text-2xl md:text-3xl font-medium text-center">
                “Glenn cleared our overgrown back lot in two days. What would have taken us a year of weekends, he handled professionally and efficiently. The guy's a machine, just like his Bobcat.”
              </blockquote>
              <cite className="block text-center mt-8 text-xl font-bold uppercase tracking-wider text-[#FF4500]">
                - The Johnson Family
              </cite>
            </BrutalCard>
          </div>
        </div>
      </section>
    </div>
  );
}