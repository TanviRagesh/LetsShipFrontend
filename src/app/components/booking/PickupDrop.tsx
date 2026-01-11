import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, MessageSquare, Truck, Package } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';

interface PickupDropProps {
  onNext: () => void;
}

export function PickupDrop({ onNext }: PickupDropProps) {
  const { bookingData, updateBookingData } = useBooking();
  const [serviceType, setServiceType] = useState<'vehicle' | 'package'>(bookingData.serviceType);
  const [pickupAddress, setPickupAddress] = useState(bookingData.pickupAddress);
  const [dropAddress, setDropAddress] = useState(bookingData.dropAddress);
  const [instructions, setInstructions] = useState(bookingData.deliveryInstructions);

  const handleContinue = () => {
    updateBookingData({
      serviceType,
      pickupAddress,
      dropAddress,
      deliveryInstructions: instructions,
    });
    onNext();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 pt-32 pb-16">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 right-20 opacity-30"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Truck className="w-24 h-24 text-blue-600" />
        </motion.div>
        <motion.div
          className="absolute bottom-1/4 left-20 opacity-30"
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Package className="w-20 h-20 text-yellow-500" />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl mb-4 text-blue-900">
            Deliver Anything, Anywhere
            <br />
            <span className="text-yellow-500">Right on Time</span>
          </h1>
          <p className="text-xl text-gray-600">
            Enter pickup and drop locations to get started
          </p>
        </motion.div>

        <motion.div
          className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-2xl mb-6 text-blue-900">
            Choose Your Service
          </h2>

          {/* Service Type Tabs */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setServiceType('vehicle')}
              className={`flex-1 py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all ${
                serviceType === 'vehicle'
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Truck className="w-5 h-5" />
              <span>Express Vehicle</span>
            </button>
            <button
              onClick={() => setServiceType('package')}
              className={`flex-1 py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all ${
                serviceType === 'package'
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Package className="w-5 h-5" />
              <span>Package Delivery</span>
            </button>
          </div>

          {/* Address Inputs */}
          <div className="space-y-5 mb-8">
            <div>
              <label className="block text-sm mb-2 text-gray-700">
                Pickup Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600" />
                <input
                  type="text"
                  value={pickupAddress}
                  onChange={(e) => setPickupAddress(e.target.value)}
                  placeholder="Enter pickup address"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700">
                Drop Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-yellow-500" />
                <input
                  type="text"
                  value={dropAddress}
                  onChange={(e) => setDropAddress(e.target.value)}
                  placeholder="Enter drop address"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700">
                Delivery Instructions (Optional)
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <textarea
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Any special instructions for delivery..."
                  className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors resize-none"
                  rows={3}
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleContinue}
            disabled={!pickupAddress || !dropAddress}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-5 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            Continue Booking
          </button>
        </motion.div>
      </div>
    </div>
  );
}
