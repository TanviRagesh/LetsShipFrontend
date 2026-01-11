import { useState } from 'react';
import { motion } from 'motion/react';
import { Package, Truck, MapPin } from 'lucide-react';

interface HeroProps {
  onStartBooking?: () => void;
}

export function Hero({ onStartBooking }: HeroProps) {
  const [activeTab, setActiveTab] = useState<'vehicle' | 'package'>('vehicle');

  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-gradient-to-br from-blue-50 via-white to-yellow-50">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated Truck */}
        <motion.div
          className="absolute top-1/4 right-20 opacity-20"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Truck className="w-32 h-32 text-blue-600" />
        </motion.div>

        {/* Animated Package */}
        <motion.div
          className="absolute bottom-1/4 left-20 opacity-20"
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Package className="w-28 h-28 text-yellow-500" />
        </motion.div>

        {/* Animated Map Pin */}
        <motion.div
          className="absolute top-1/3 left-1/4 opacity-15"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <MapPin className="w-20 h-20 text-blue-500" />
        </motion.div>

        {/* Additional decorative circles */}
        <motion.div
          className="absolute top-1/2 right-1/3 w-64 h-64 bg-blue-200 rounded-full opacity-10 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-yellow-200 rounded-full opacity-10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-20 pb-16">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <motion.h1
            className="text-6xl mb-6 text-blue-900"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Fast Package & Express Delivery
            <br />
            <span className="text-yellow-500">in Mumbai</span>
          </motion.h1>
          
          <motion.p
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Experience hassle-free pickups and lightning-fast drop-offs across Mumbai.
            Quick, reliable, and always on time.
          </motion.p>
        </div>

        {/* Booking Card */}
        <motion.div
          className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-2xl mb-6 text-blue-900 text-center">
            Deliver Anything, Anywhere
            <span className="block text-lg text-gray-500 mt-1">Right on Time</span>
          </h2>

          {/* Tabs */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setActiveTab('vehicle')}
              className={`flex-1 py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all ${
                activeTab === 'vehicle'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Truck className="w-5 h-5" />
              <span>Express Vehicle Delivery</span>
            </button>
            <button
              onClick={() => setActiveTab('package')}
              className={`flex-1 py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all ${
                activeTab === 'package'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Package className="w-5 h-5" />
              <span>Package Delivery</span>
            </button>
          </div>

          {/* Input Fields */}
          <div className="space-y-4 mb-8">
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600" />
              <input
                type="text"
                placeholder="Enter pickup location"
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-yellow-500" />
              <input
                type="text"
                placeholder="Enter drop location"
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* CTA Button */}
          <button 
            onClick={onStartBooking}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-5 rounded-xl text-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
            Book Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}