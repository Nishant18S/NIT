import { motion } from 'framer-motion';
import { Shield, Brain, Video, MessageSquare, Database, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Decentralized Workflow Access',
    description: 'Secure, role-based logins from constable to SP level. Officers can upload, review, and track cases collaboratively with complete audit trails and permission controls.',
    color: 'from-blue-500 to-blue-700',
  },
  {
    icon: Brain,
    title: 'AI-Powered News & Fraud Analysis',
    description: 'Real-time sentiment analysis, fraud pattern detection, and trend summaries from online sources. Automatically identify emerging threats and criminal patterns.',
    color: 'from-purple-500 to-purple-700',
  },
  {
    icon: Video,
    title: 'Secure Virtual Investigation Room',
    description: 'Private video meetings for IIC, SP, and IOs with end-to-end encryption. Collaborate on sensitive cases with secure screen sharing and recording capabilities.',
    color: 'from-green-500 to-green-700',
  },
  {
    icon: MessageSquare,
    title: 'Multilingual Legal Chatbot',
    description: 'AI suggesting IPC/CrPC sections based on crime description. Supports Odia, Hindi, and English with natural language processing for accurate legal guidance.',
    color: 'from-amber-500 to-amber-700',
  },
  {
    icon: Database,
    title: 'Digital Evidence Vault',
    description: 'Cloud-stored evidence with timestamped metadata and role-based access. Maintains chain of custody with immutable logs for court admissibility.',
    color: 'from-red-500 to-red-700',
  },
  {
    icon: BarChart3,
    title: 'Smart Case Dashboard',
    description: 'Visual crime analytics, conviction rates, and progress metrics. Real-time insights into departmental performance and resource allocation.',
    color: 'from-teal-500 to-teal-700',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Intelligent Features for Modern Policing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform integrates cutting-edge AI technology with practical law enforcement needs, creating a seamless workflow from constable to superintendent level.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
