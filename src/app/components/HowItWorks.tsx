import { motion } from 'motion/react';
import { MapPin, Package, CreditCard } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Enter Pickup & Drop Details',
      description: 'Simply enter your pickup and delivery addresses to get started',
      icon: MapPin,
      color: 'from-blue-500 to-blue-600',
    },
    {
      number: '02',
      title: 'Add Package / Vehicle Details',
      description: 'Choose package size or select vehicle type based on your needs',
      icon: Package,
      color: 'from-purple-500 to-purple-600',
    },
    {
      number: '03',
      title: 'Pay & Track Delivery',
      description: 'Make payment and track your delivery in real-time',
      icon: CreditCard,
      color: 'from-yellow-500 to-yellow-600',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')]" />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl mb-4 text-white">
            How It Works
          </h2>
          <p className="text-xl text-blue-200">
            Get started in 3 simple steps
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-28 left-0 right-0 h-1 bg-yellow-500/30 hidden lg:block" 
                 style={{ left: '15%', right: '15%' }} />

            {/* Steps */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <div className="text-center">
                    {/* Number Circle */}
                    <div className="relative inline-flex items-center justify-center mb-6">
                      <div className="absolute w-32 h-32 bg-yellow-500/20 rounded-full animate-pulse" />
                      <div className="relative w-28 h-28 bg-yellow-500 rounded-full flex items-center justify-center shadow-2xl">
                        <span className="text-4xl text-blue-900">
                          {step.number}
                        </span>
                      </div>
                    </div>

                    {/* Icon */}
                    <div className="mb-4 flex justify-center">
                      <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                        <step.icon className="w-8 h-8 text-yellow-500" />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl mb-3 text-white">
                      {step.title}
                    </h3>
                    <p className="text-blue-200">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}