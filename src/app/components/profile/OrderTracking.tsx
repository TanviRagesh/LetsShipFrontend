import { motion } from 'motion/react';
import { MapPin, Package, Truck, CheckCircle, Clock, Phone, User } from 'lucide-react';

interface OrderTrackingProps {
  orderId: string;
  onBack: () => void;
}

export function OrderTracking({ orderId, onBack }: OrderTrackingProps) {
  // Mock order data
  const order = {
    id: orderId,
    status: 'in-transit',
    pickup: 'Powai, Mumbai, Maharashtra 400076',
    drop: 'Thane West, Mumbai, Maharashtra 400601',
    type: 'Vehicle Delivery - 2-WHEELER',
    price: 130,
    driver: {
      name: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      vehicle: 'MH-02-AB-1234',
      rating: 4.8,
    },
    estimatedTime: '30 minutes',
  };

  const trackingSteps = [
    {
      id: 1,
      title: 'Order Placed',
      description: 'Your order has been confirmed',
      time: '11:30 AM',
      status: 'completed',
      icon: CheckCircle,
    },
    {
      id: 2,
      title: 'Pickup Done',
      description: 'Package picked up from location',
      time: '11:45 AM',
      status: 'completed',
      icon: Package,
    },
    {
      id: 3,
      title: 'In Transit',
      description: 'Your package is on the way',
      time: '12:15 PM',
      status: 'current',
      icon: Truck,
    },
    {
      id: 4,
      title: 'Near Destination',
      description: 'Driver is approaching drop location',
      time: 'Pending',
      status: 'pending',
      icon: MapPin,
    },
    {
      id: 5,
      title: 'Delivered',
      description: 'Package delivered successfully',
      time: 'Pending',
      status: 'pending',
      icon: CheckCircle,
    },
  ];

  const getStepColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-600 text-white border-green-600';
      case 'current':
        return 'bg-blue-600 text-white border-blue-600 animate-pulse';
      case 'pending':
        return 'bg-gray-200 text-gray-400 border-gray-300';
      default:
        return 'bg-gray-200 text-gray-400 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 pt-32 pb-16">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <button
              onClick={onBack}
              className="mb-4 px-6 py-2 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              ← Back to Orders
            </button>
            <h1 className="text-4xl mb-2 text-blue-900">
              Track Your Delivery
            </h1>
            <p className="text-gray-600">Order #{order.id}</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left - Timeline */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white rounded-3xl shadow-2xl p-8">
                <h2 className="text-2xl mb-8 text-blue-900">
                  Delivery Status
                </h2>

                <div className="space-y-8">
                  {trackingSteps.map((step, index) => (
                    <div key={step.id} className="relative">
                      {/* Connecting Line */}
                      {index < trackingSteps.length - 1 && (
                        <div
                          className={`absolute left-6 top-16 w-0.5 h-16 ${
                            step.status === 'completed' ? 'bg-green-600' : 'bg-gray-300'
                          }`}
                        />
                      )}

                      <div className="flex items-start gap-4">
                        {/* Icon */}
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center border-2 flex-shrink-0 transition-all ${getStepColor(
                            step.status
                          )}`}
                        >
                          <step.icon className="w-6 h-6" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 pt-2">
                          <div className="flex items-start justify-between mb-2">
                            <h3
                              className={`text-xl ${
                                step.status === 'pending' ? 'text-gray-400' : 'text-gray-900'
                              }`}
                            >
                              {step.title}
                            </h3>
                            <span
                              className={`text-sm ${
                                step.status === 'pending' ? 'text-gray-400' : 'text-gray-600'
                              }`}
                            >
                              {step.time}
                            </span>
                          </div>
                          <p
                            className={`text-sm ${
                              step.status === 'pending' ? 'text-gray-400' : 'text-gray-600'
                            }`}
                          >
                            {step.description}
                          </p>

                          {/* Current Step Highlight */}
                          {step.status === 'current' && (
                            <motion.div
                              className="mt-4 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl"
                              initial={{ scale: 0.9, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="flex items-center gap-2 text-blue-600 mb-2">
                                <Clock className="w-5 h-5" />
                                <span className="text-sm">Estimated arrival in {order.estimatedTime}</span>
                              </div>
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right - Order Details & Driver Info */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {/* Driver Info */}
              <div className="bg-white rounded-3xl shadow-2xl p-6">
                <h3 className="text-xl mb-6 text-blue-900">
                  Driver Details
                </h3>

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg text-gray-900 mb-1">
                      {order.driver.name}
                    </h4>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg
                            key={star}
                            className={`w-4 h-4 ${
                              star <= Math.floor(order.driver.rating)
                                ? 'text-yellow-500'
                                : 'text-gray-300'
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">{order.driver.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-gray-700">
                    <Truck className="w-5 h-5 text-blue-600" />
                    <span className="text-sm">{order.driver.vehicle}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <Phone className="w-5 h-5 text-blue-600" />
                    <span className="text-sm">{order.driver.phone}</span>
                  </div>
                </div>

                <button className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5" />
                  <span>Call Driver</span>
                </button>
              </div>

              {/* Order Summary */}
              <div className="bg-white rounded-3xl shadow-2xl p-6">
                <h3 className="text-xl mb-6 text-blue-900">
                  Order Summary
                </h3>

                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Service Type</p>
                    <p className="text-sm text-gray-900">{order.type}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 mb-2">Route</p>
                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
                        <p className="text-sm text-gray-900">{order.pickup}</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-yellow-500 mt-1 flex-shrink-0" />
                        <p className="text-sm text-gray-900">{order.drop}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Total Paid</span>
                    <span className="text-2xl text-blue-600">₹{order.price}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
