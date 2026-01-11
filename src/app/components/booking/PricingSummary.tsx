import { motion } from 'motion/react';
import { MapPin, Package, Truck, Clock, IndianRupee } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';

interface PricingSummaryProps {
  onNext: () => void;
  onBack: () => void;
}

export function PricingSummary({ onNext, onBack }: PricingSummaryProps) {
  const { bookingData, updateBookingData } = useBooking();

  const calculatePrice = () => {
    if (bookingData.serviceType === 'package') {
      const basePrices = { small: 50, medium: 120, large: 250 };
      return basePrices[bookingData.packageSize || 'small'] + 50; // +50 for distance
    } else {
      const basePrices = { '2-wheeler': 80, '3-wheeler': 150, 'mini-truck': 350 };
      return basePrices[bookingData.vehicleType || '2-wheeler'] + 50;
    }
  };

  const estimatedPrice = calculatePrice();

  const handleProceed = () => {
    updateBookingData({ estimatedPrice });
    onNext();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 pt-32 pb-16">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Summary Details */}
          <motion.div
            className="bg-white rounded-3xl shadow-2xl p-8"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl mb-6 text-blue-900">
              Booking Summary
            </h2>

            <div className="space-y-6">
              {/* Pickup & Drop */}
              <div className="p-4 bg-blue-50 rounded-xl">
                <div className="flex items-start gap-3 mb-3">
                  <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">Pickup Location</p>
                    <p className="text-gray-900">{bookingData.pickupAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-yellow-500 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">Drop Location</p>
                    <p className="text-gray-900">{bookingData.dropAddress}</p>
                  </div>
                </div>
              </div>

              {/* Service Details */}
              <div className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  {bookingData.serviceType === 'package' ? (
                    <Package className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Truck className="w-5 h-5 text-blue-600" />
                  )}
                  <p className="text-sm text-gray-600">Service Type</p>
                </div>
                <p className="text-gray-900">
                  {bookingData.serviceType === 'package'
                    ? `Package Delivery - ${bookingData.packageSize?.toUpperCase()}`
                    : `Express Vehicle - ${bookingData.vehicleType?.toUpperCase()}`}
                </p>
                {bookingData.packageWeight && (
                  <p className="text-sm text-gray-600 mt-1">
                    Weight: {bookingData.packageWeight}kg
                  </p>
                )}
              </div>

              {/* Estimated Time */}
              <div className="p-4 bg-yellow-50 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-5 h-5 text-yellow-600" />
                  <p className="text-sm text-gray-600">Estimated Delivery Time</p>
                </div>
                <p className="text-gray-900">
                  {bookingData.serviceType === 'vehicle'
                    ? 'Same day (2-4 hours)'
                    : '24-48 hours'}
                </p>
              </div>

              {/* Instructions */}
              {bookingData.deliveryInstructions && (
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Delivery Instructions</p>
                  <p className="text-gray-900">{bookingData.deliveryInstructions}</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right - Pricing */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl shadow-2xl p-8 text-white">
              <h3 className="text-2xl mb-6">Price Breakdown</h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center pb-4 border-b border-white/20">
                  <span>Base Fare</span>
                  <span className="text-xl">
                    ₹{bookingData.serviceType === 'package'
                      ? bookingData.packageSize === 'small'
                        ? 50
                        : bookingData.packageSize === 'medium'
                        ? 120
                        : 250
                      : bookingData.vehicleType === '2-wheeler'
                      ? 80
                      : bookingData.vehicleType === '3-wheeler'
                      ? 150
                      : 350}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-white/20">
                  <span>Distance Charge</span>
                  <span className="text-xl">₹50</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-white/20">
                  <span>Platform Fee</span>
                  <span className="text-xl">₹0</span>
                </div>
              </div>

              <div className="pt-6 border-t border-white/20">
                <div className="flex justify-between items-center">
                  <span className="text-2xl">Total Amount</span>
                  <div className="flex items-center gap-1">
                    <IndianRupee className="w-8 h-8" />
                    <span className="text-4xl">{estimatedPrice}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-green-600">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm">Live GPS tracking included</span>
                </div>
                <div className="flex items-center gap-3 text-green-600">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm">Insurance coverage</span>
                </div>
                <div className="flex items-center gap-3 text-green-600">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm">24/7 customer support</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={onBack}
                  className="px-8 py-4 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleProceed}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
