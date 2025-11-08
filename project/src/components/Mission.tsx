import { motion } from 'framer-motion';
import { Target, Eye, Star } from 'lucide-react';

const missions = [
  {
    icon: Target,
    title: 'Mission',
    description: 'To modernize policing through digital intelligence, empowering every officer with AI-driven tools and data-driven insights for faster, more effective law enforcement.',
    color: 'from-blue-500 to-blue-700',
  },
  {
    icon: Eye,
    title: 'Vision',
    description: 'A fully connected, AI-enabled investigation ecosystem where technology and human expertise combine to create the safest state in India through transparent, accountable policing.',
    color: 'from-amber-500 to-amber-700',
  },
  {
    icon: Star,
    title: 'Core Values',
    description: 'Integrity in every action, accountability at every level, transparency in all processes, and continuous innovation to serve and protect the people of Odisha.',
    color: 'from-green-500 to-green-700',
  },
];

export default function Mission() {
  return (
    <section id="mission" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Our Mission, Vision & Values
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Guided by principles of integrity, innovation, and service to build a safer Odisha.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {missions.map((mission, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`w-24 h-24 mx-auto mb-6 bg-gradient-to-br ${mission.color} rounded-full flex items-center justify-center shadow-xl`}
              >
                <mission.icon className="text-white" size={48} />
              </motion.div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">{mission.title}</h3>
              <p className="text-gray-600 leading-relaxed">{mission.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
