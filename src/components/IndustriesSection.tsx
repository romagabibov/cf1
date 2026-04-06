import { motion } from 'motion/react';

const industries = [
  { name: 'Commercial Real Estate', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop' },
  { name: 'Residential Complexes', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070&auto=format&fit=crop' },
  { name: 'Construction Sites', image: 'https://images.unsplash.com/photo-1541888086925-eb3225f6c747?q=80&w=2070&auto=format&fit=crop' },
  { name: 'Retail & Hospitality', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop' },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="py-32 bg-blue-50">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-4">Industries We Serve</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-blue-950 tracking-tight">
            Tailored Protection for Every Sector.
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((industry, idx) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative h-[400px] rounded-3xl overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-shadow"
            >
              <img 
                src={industry.image} 
                alt={industry.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-900/60 to-transparent opacity-90 group-hover:opacity-70 transition-opacity"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="w-8 h-1 bg-yellow-400 mb-4 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                <h4 className="text-2xl font-bold text-white">{industry.name}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
