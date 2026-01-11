import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, CreditCard, Wallet, Building } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';

interface CheckoutProps {
  onNext: () => void;
  onBack: () => void;
}

export function Checkout({ onNext, onBack }: CheckoutProps) {
  const { bookingData, updateBookingData } = useBooking();
  const [formData, setFormData] = useState({
    name: bookingData.userName || '',
    email: bookingData.userEmail || '',
    phone: bookingData.userPhone || '',
  });
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cash'>('upi');

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleProceed = () => {
    updateBookingData({
      userName: formData.name,
      userEmail: formData.email,
      userPhone: formData.phone,
    });
    onNext();
  };

  const paymentMethods = [
    { id: 'upi' as const, title: 'UPI Payment', icon: Wallet, description: 'PhonePe, GPay, Paytm' },
    { id: 'card' as const, title: 'Card Payment', icon: CreditCard, description: 'Credit/Debit Card' },
    { id: 'cash' as const, title: 'Cash on Delivery', icon: Building, description: 'Pay on delivery' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 pt-32 pb-16">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - User Details */}
          <motion.div
            className="bg-white rounded-3xl shadow-2xl p-8"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl mb-6 text-blue-900">
              Your Details
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm mb-2 text-gray-700">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="Enter your phone number"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-xl">
              <p className="text-sm text-blue-800">
                📱 We'll send booking confirmation and tracking updates to these contact details
              </p>
            </div>
          </motion.div>

          {/* Right - Payment Method */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <h2 className="text-3xl mb-6 text-blue-900">
                Payment Method
              </h2>

              <div className="space-y-4 mb-8">
                {paymentMethods.map((method) => (
                  <motion.button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`w-full p-5 rounded-xl border-2 transition-all flex items-center gap-4 ${
                      paymentMethod === method.id
                        ? 'border-blue-600 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        paymentMethod === method.id ? 'bg-blue-600' : 'bg-gray-100'
                      }`}
                    >
                      <method.icon
                        className={`w-6 h-6 ${
                          paymentMethod === method.id ? 'text-white' : 'text-gray-600'
                        }`}
                      />
                    </div>
                    <div className="text-left">
                      <h4 className="text-lg text-gray-900">{method.title}</h4>
                      <p className="text-sm text-gray-600">{method.description}</p>
                    </div>
                    <div className="ml-auto">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          paymentMethod === method.id
                            ? 'border-blue-600 bg-blue-600'
                            : 'border-gray-300'
                        }`}
                      >
                        {paymentMethod === method.id && (
                          <div className="w-3 h-3 bg-white rounded-full" />
                        )}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Order Summary */}
              <div className="p-5 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl text-white mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-blue-100">Total Amount</span>
                  <span className="text-3xl">₹{bookingData.estimatedPrice}</span>
                </div>
                <p className="text-sm text-blue-100">Including all taxes and fees</p>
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
                  disabled={!formData.name || !formData.email || !formData.phone}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  Pay Now
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
