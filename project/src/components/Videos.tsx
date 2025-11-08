import { motion } from 'framer-motion';
import { Play, Shield, Activity, FileSearch, Zap, MessageCircle, BookOpen } from 'lucide-react';
import { useState } from 'react';

const videos = [
  {
    icon: Shield,
    title: 'Cyber Security & Data Protection',
    description: 'Secure data handling, digital evidence encryption, and anti-fraud protection protocols.',
    thumbnail: 'https://images.unsplash.com/photo-1605902711622-cfb43c4437d1?q=80&w=1200&auto=format&fit=crop',
  },
  {
    icon: Activity,
    title: 'AI-Powered Crime Analysis',
    description: 'Artificial Intelligence models detecting criminal behavior and predicting hotspots.',
    thumbnail: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?q=80&w=1200&auto=format&fit=crop',
  },
  {
    icon: FileSearch,
    title: 'Digital Forensics & Evidence',
    description: 'Advanced forensic workflows ensuring evidence integrity from collection to court.',
    thumbnail: 'https://images.unsplash.com/photo-1591696331119-ef8f95e00454?q=80&w=1200&auto=format&fit=crop',
  },
  {
    icon: Zap,
    title: 'Smart Policing Operations',
    description: 'Connected field systems enabling coordinated missions between SP, IIC & investigators.',
    thumbnail: 'https://images.unsplash.com/photo-1592496001020-6e9a9040f3c6?q=80&w=1200&auto=format&fit=crop',
  },
  {
    icon: MessageCircle,
    title: 'AI Chatbot Demonstration',
    description: 'Odisha Police\'s multilingual chatbot assisting officers with IPC section mapping.',
    thumbnail: 'https://images.unsplash.com/photo-1608495746060-f5b76e03706d?q=80&w=1200&auto=format&fit=crop',
  },
  {
    icon: BookOpen,
    title: 'Training & Awareness Programs',
    description: 'Officer development initiatives on cyber safety and investigative intelligence tools.',
    thumbnail: 'https://images.unsplash.com/photo-1614064641938-3b8b6b48294e?q=80&w=1200&auto=format&fit=crop',
  },
];

export default function Videos() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="videos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Odisha Police Cyber Intelligence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the future of policing — digital forensics, AI analytics, and smart investigation systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: hoveredIndex === index ? 1 : 0 }}
                    className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center"
                  >
                    <Play className="text-white ml-1" size={32} />
                  </motion.div>
                </div>
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 bg-white/90 rounded-lg flex items-center justify-center">
                    <video.icon className="text-blue-900" size={24} />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-3">{video.title}</h3>
                <p className="text-gray-600 leading-relaxed">{video.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
