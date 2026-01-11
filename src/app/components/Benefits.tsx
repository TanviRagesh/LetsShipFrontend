import { motion } from 'motion/react';
import { Zap, Shield, MapPin, DollarSign, Clock, Headphones } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: Zap,
      title: 'Fast & Reliable',
      description: 'Quick pickup and delivery within hours',
      color: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      icon: DollarSign,
      title: 'Transparent Pricing',
      description: 'Know the exact cost before you book',
      color: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      icon: MapPin,
      title: 'Live Tracking',
      description: 'Track your delivery in real-time',
      color: 'bg-purple-100',
      iconColor: 'text-purple-600',
    },
    {
      icon: Clock,
      title: 'Easy Booking',
      description: 'Book in minutes with our simple flow',
      color: 'bg-yellow-100',
      iconColor: 'text-yellow-600',
    },
    {
      icon: Shield,
      title: 'Secure Handling',
      description: 'Your packages are safe with us',
      color: 'bg-red-100',
      iconColor: 'text-red-600',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Always here to help you',
      color: 'bg-indigo-100',
      iconColor: 'text-indigo-600',
    },
  ];

  return (
    <section id="benefits" className="py-24 bg-gradient-to-br from-blue-50 via-white to-yellow-50">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl mb-4 text-blue-900">
            Why Choose Let's Shyp?
          </h2>
          <p className="text-xl text-gray-600">
            Benefits that make your delivery experience seamless
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className={`w-16 h-16 ${benefit.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <benefit.icon className={`w-8 h-8 ${benefit.iconColor}`} />
              </div>
              
              <h3 className="text-2xl mb-3 text-gray-900">
                {benefit.title}
              </h3>
              <p className="text-gray-600 text-base leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
