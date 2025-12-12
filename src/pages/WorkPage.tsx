import React from 'react';
import { BrutalCard, SectionHeader } from '@/components/BrutalistUI';
import { cn } from '@/lib/utils';
const projects = [
  {
    title: 'Johnson Lot Clearing',
    before: 'https://images.unsplash.com/photo-1516238840578-b589466536d2?q=80&w=2070&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=1887&auto=format&fit=crop',
    description: 'Transformed a 2-acre overgrown plot into a build-ready site in under 3 days.',
    span: 'lg:col-span-2',
  },
  {
    title: 'Miller Creek Culvert',
    before: 'https://images.unsplash.com/photo-1543323435-a8a1aa8ason?q=80&w=1974&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1618335829737-25a411561f3c?q=80&w=2070&auto=format&fit=crop',
    description: 'Installed a 24-inch culvert to fix a long-standing driveway washout issue.',
    span: 'lg:col-span-1',
  },
  {
    title: 'Davis Stump Removal',
    before: 'https://images.unsplash.com/photo-1604349363821-424b339a55a3?q=80&w=1887&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1585179357229-1672102dba69?q=80&w=2070&auto=format&fit=crop',
    description: 'Ground down over 15 large pine stumps to prep for a new lawn.',
    span: 'lg:col-span-1',
  },
  {
    title: 'Commercial Site Prep',
    before: 'https://images.unsplash.com/photo-1551711636-0c59e3a354a3?q=80&w=2070&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop',
    description: 'Full excavation and grading for a new commercial building foundation.',
    span: 'lg:col-span-2',
  },
];
const ProjectImage = ({ src, alt, label }: { src: string; alt: string; label: string }) => (
  <div className="relative">
    <img src={src} alt={alt} className="w-full h-64 object-cover border-4 border-black grayscale group-hover:grayscale-0 transition-all duration-300" />
    <div className="absolute top-2 left-2 bg-[#FF4500] text-black px-2 py-1 text-sm font-bold uppercase tracking-wider border-2 border-black">
      {label}
    </div>
  </div>
);
export function WorkPage() {
  return (
    <div className="bg-[#F0F0F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <SectionHeader>The Work</SectionHeader>
        <p className="mt-6 max-w-3xl mx-auto text-center text-xl md:text-2xl font-medium">
          Seeing is believing. Here’s a look at the transformations we’ve delivered. Hover over a project to see the results.
        </p>
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {projects.map((project) => (
            <div key={project.title} className={cn('group', project.span)}>
              <BrutalCard className="h-full flex flex-col">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <ProjectImage src={project.before} alt={`${project.title} before`} label="Before" />
                  <ProjectImage src={project.after} alt={`${project.title} after`} label="After" />
                </div>
                <div className="mt-6">
                  <h3 className="text-3xl font-black uppercase tracking-tighter">{project.title}</h3>
                  <p className="mt-2 text-lg font-medium">{project.description}</p>
                </div>
              </BrutalCard>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}