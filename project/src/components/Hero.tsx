import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 relative overflow-hidden pt-24">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(212, 175, 55, 0.3) 40px, rgba(212, 175, 55, 0.3) 41px)`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Empowering Investigations with{' '}
              <span className="text-amber-400">Artificial Intelligence</span>
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              A unified digital ecosystem for investigators, officers, and command centers — combining decentralization, AI insights, and collaboration tools to transform law enforcement in Odisha.
            </p>
            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-amber-500 text-blue-900 rounded-full font-bold flex items-center gap-2 shadow-xl hover:bg-amber-400 transition-colors"
              >
                View Strategic Plan
                <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent text-white rounded-full font-bold flex items-center gap-2 border-2 border-white hover:bg-white hover:text-blue-900 transition-all"
              >
                <Play size={20} />
                Explore Platform
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl p-6 shadow-2xl">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white p-4 rounded-lg shadow-md"
                  >
                    <div className="text-3xl font-bold text-blue-900">2,847</div>
                    <div className="text-sm text-gray-600">Active Cases</div>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white p-4 rounded-lg shadow-md"
                  >
                    <div className="text-3xl font-bold text-blue-900">94%</div>
                    <div className="text-sm text-gray-600">Resolution Rate</div>
                  </motion.div>
                </div>
                <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-lg p-4 h-40 flex items-end gap-2">
                  {[60, 80, 70, 90].map((height, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="flex-1 bg-amber-500 rounded-t-lg"
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-amber-500 to-transparent" />
    </section>
  );
}
