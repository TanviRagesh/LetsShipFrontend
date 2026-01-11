import { motion } from 'motion/react';
import { MapPin, Package, CreditCard } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';

export function StepIndicator() {
  const { currentStep } = useBooking();

  const steps = [
    { number: 1, title: 'Pickup & Drop', icon: MapPin },
    { number: 2, title: 'Package Details', icon: Package },
    { number: 3, title: 'Pay & Track', icon: CreditCard },
  ];

  return (
    <div className="bg-white shadow-sm py-6 sticky top-20 z-40">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between relative">
            {/* Progress Line */}
            <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200" style={{ left: '8%', right: '8%' }} />
            <motion.div
              className="absolute top-6 left-0 h-1 bg-blue-600"
              style={{ left: '8%' }}
              initial={{ width: '0%' }}
              animate={{ width: currentStep === 1 ? '0%' : currentStep === 2 ? '42%' : '84%' }}
              transition={{ duration: 0.5 }}
            />

            {/* Steps */}
            {steps.map((step) => (
              <div key={step.number} className="flex flex-col items-center relative z-10">
                <motion.div
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                    currentStep >= step.number
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                  whileHover={{ scale: 1.05 }}
                >
                  <step.icon className="w-5 h-5" />
                </motion.div>
                <span
                  className={`text-sm ${
                    currentStep >= step.number ? 'text-blue-600' : 'text-gray-400'
                  }`}
                >
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
