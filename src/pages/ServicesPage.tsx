import React from 'react';
import { Tractor, TreePine, Shovel, Wrench, Route, Fence } from 'lucide-react';
import { BrutalCard, SectionHeader } from '@/components/BrutalistUI';
const services = [
  {
    icon: Tractor,
    title: 'Land Clearing',
    description: 'From overgrown lots to dense brush, we clear it all. We remove trees, stumps, and debris to give you a clean slate for your project.',
  },
  {
    icon: TreePine,
    title: 'Stump Grinding',
    description: 'Left with unsightly stumps? Our high-powered grinders turn them into mulch, leaving your land level and ready for use.',
  },
  {
    icon: Route,
    title: 'Culvert Installation',
    description: 'Proper drainage is critical. We install durable culverts to manage water flow and prevent erosion on your property or driveway.',
  },
  {
    icon: Shovel,
    title: 'Excavation & Grading',
    description: 'Need a foundation dug? A driveway graded? We provide precise excavation services to prepare your site for construction.',
  },
  {
    icon: Wrench,
    title: 'General Bobcat Work',
    description: 'If it involves moving dirt, rock, or debris, we can probably do it. Trenching, post-hole digging, material moving, and more.',
  },
  {
    icon: Fence,
    title: 'Site Preparation',
    description: 'Getting your land ready for building is our specialty. We handle everything from initial clearing to final grading.',
  },
];
export function ServicesPage() {
  return (
    <div className="bg-[#F0F0F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <SectionHeader>What We Do</SectionHeader>
        <p className="mt-6 max-w-3xl mx-auto text-center text-xl md:text-2xl font-medium">
          We offer a range of heavy machinery services. No job is too tough. If you don't see what you need, just ask.
        </p>
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {services.map((service) => (
            <BrutalCard 
              key={service.title} 
              className="flex flex-col transition-all duration-200 hover:-translate-y-2 hover:shadow-hard-black-hover"
            >
              <div className="flex items-center gap-4">
                <service.icon className="w-12 h-12 text-[#FF4500]" />
                <h3 className="text-3xl font-black uppercase tracking-tighter">
                  {service.title}
                </h3>
              </div>
              <p className="mt-4 text-lg font-medium flex-grow">
                {service.description}
              </p>
            </BrutalCard>
          ))}
        </div>
      </div>
    </div>
  );
}