import { motion } from 'motion/react';
import { Package, Truck, MapPin, Shield, Clock, Bike } from 'lucide-react';

interface ServicesProps {
  onGetStarted?: () => void;
}

export function Services({ onGetStarted }: ServicesProps) {
  const services = [
    {
      title: 'Package Delivery',
      badge: 'Nationwide',
      badgeColor: 'bg-blue-600',
      icon: Package,
      description: 'Fast and reliable package delivery across India',
      features: [
        { icon: Clock, text: '24-48 hour delivery' },
        { icon: Package, text: 'Up to 50kg weight capacity' },
        { icon: MapPin, text: 'Real-time tracking' },
        { icon: Shield, text: 'Insurance coverage included' },
      ],
      gradient: 'from-blue-600 to-blue-700',
    },
    {
      title: 'Express Vehicle Delivery',
      badge: 'Same-day',
      badgeColor: 'bg-yellow-500',
      icon: Truck,
      description: 'Instant local delivery with multiple vehicle options',
      features: [
        { icon: Clock, text: 'Same-day pickup & delivery' },
        { icon: Bike, text: '2-wheeler, 3-wheeler, mini-truck' },
        { icon: MapPin, text: 'Live GPS tracking' },
        { icon: Shield, text: 'Trained delivery partners' },
      ],
      gradient: 'from-yellow-500 to-yellow-600',
    },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl mb-4 text-blue-900">
            Choose how you want to Ship
          </h2>
          <p className="text-xl text-gray-600">
            Select the perfect delivery solution for your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Header with gradient */}
              <div className={`bg-gradient-to-r ${service.gradient} p-8 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                      <service.icon className="w-8 h-8" />
                    </div>
                    <span className={`${service.badgeColor} px-4 py-2 rounded-full text-sm text-white`}>
                      {service.badge}
                    </span>
                  </div>
                  <h3 className="text-3xl mb-2">
                    {service.title}
                  </h3>
                  <p className="text-white/90">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Features */}
              <div className="p-8">
                <div className="space-y-4">
                  {service.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <feature.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <span className="text-gray-700">
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={onGetStarted}
                  className={`w-full mt-6 bg-gradient-to-r ${service.gradient} text-white py-4 rounded-xl hover:shadow-lg transition-all transform hover:-translate-y-0.5 font-medium`}
                >
                  Get Started
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}