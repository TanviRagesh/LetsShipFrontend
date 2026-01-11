import { motion } from 'motion/react';
import { User, Mail, Phone, MapPin, Building, Package, Eye, Edit, CreditCard, Truck, CheckCircle, Clock, Navigation } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';

interface ProfileProps {
  onBackToHome: () => void;
  onViewOrder: (orderId: string) => void;
  onEditProfile: () => void;
}

export function Profile({ onBackToHome, onViewOrder, onEditProfile }: ProfileProps) {
  const { userProfile, orders } = useBooking();

  if (!userProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 pt-32 pb-16">
        <div className="container mx-auto px-6">
          <div className="max-w-md mx-auto text-center">
            <h2 className="text-2xl text-gray-900 mb-4">No Profile Found</h2>
            <p className="text-gray-600 mb-6">Please register to create your profile</p>
            <button
              onClick={onBackToHome}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'in-transit':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'pickup-done':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return CheckCircle;
      case 'in-transit':
        return Navigation;
      case 'pickup-done':
        return Truck;
      default:
        return Clock;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'Delivered';
      case 'in-transit':
        return 'In Transit';
      case 'pickup-done':
        return 'Pickup Done';
      default:
        return 'Processing';
    }
  };

  const totalSpent = orders.reduce((sum: number, order: any) => sum + order.price, 0);
  const completedOrders = orders.filter((order: any) => order.status === 'delivered').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 pt-32 pb-16">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-7xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl mb-2 text-blue-900">My Profile</h1>
              <p className="text-gray-600">Manage your account and view order history</p>
            </div>
            <button
              onClick={onBackToHome}
              className="px-6 py-3 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Back to Home
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Profile Info */}
            <div className="lg:col-span-1 space-y-6">
              {/* Profile Card */}
              <motion.div
                className="bg-white rounded-2xl shadow-lg p-8"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl text-blue-900">Profile Details</h2>
                  <button
                    onClick={onEditProfile}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Edit Profile"
                  >
                    <Edit className="w-5 h-5 text-gray-600" />
                  </button>
                </div>

                <div className="flex items-center justify-center mb-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white text-3xl">
                    {userProfile.name.charAt(0).toUpperCase()}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Full Name</p>
                      <p className="text-gray-900">{userProfile.name}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="text-gray-900">{userProfile.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="text-gray-900">{userProfile.phone}</p>
                    </div>
                  </div>

                  {userProfile.address && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Address</p>
                        <p className="text-gray-900">{userProfile.address}</p>
                        {(userProfile.city || userProfile.state || userProfile.zipCode) && (
                          <p className="text-gray-900">
                            {[userProfile.city, userProfile.state, userProfile.zipCode]
                              .filter(Boolean)
                              .join(', ')}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Stats Card */}
              <motion.div
                className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg p-8 text-white"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-xl mb-6">Account Summary</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                      <Package className="w-5 h-5" />
                      <span>Total Orders</span>
                    </div>
                    <span className="text-2xl">{orders.length}</span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5" />
                      <span>Completed</span>
                    </div>
                    <span className="text-2xl">{completedOrders}</span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5" />
                      <span>Total Spent</span>
                    </div>
                    <span className="text-2xl">₹{totalSpent}</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Order History */}
            <div className="lg:col-span-2">
              <motion.div
                className="bg-white rounded-2xl shadow-lg p-8"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h2 className="text-2xl mb-6 text-blue-900">Order History</h2>

                {orders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600">No orders yet</p>
                    <button
                      onClick={onBackToHome}
                      className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                    >
                      Start Shipping
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order: any, index: number) => {
                      const StatusIcon = getStatusIcon(order.status);
                      return (
                        <motion.div
                          key={order.id}
                          className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-md transition-all"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <p className="text-sm text-gray-500 mb-1">Order ID</p>
                              <p className="text-lg text-gray-900">{order.id}</p>
                            </div>
                            <span className={`px-4 py-2 rounded-full text-sm border-2 flex items-center gap-2 ${getStatusColor(order.status)}`}>
                              <StatusIcon className="w-4 h-4" />
                              {getStatusText(order.status)}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="flex items-start gap-3">
                              <MapPin className="w-5 h-5 text-green-600 mt-0.5" />
                              <div>
                                <p className="text-sm text-gray-500">Pickup</p>
                                <p className="text-gray-900">{order.pickup}</p>
                              </div>
                            </div>

                            <div className="flex items-start gap-3">
                              <MapPin className="w-5 h-5 text-red-600 mt-0.5" />
                              <div>
                                <p className="text-sm text-gray-500">Drop</p>
                                <p className="text-gray-900">{order.drop}</p>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                            <div>
                              <p className="text-sm text-gray-500">Service Type</p>
                              <p className="text-gray-900">{order.type}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Date</p>
                              <p className="text-gray-900">{order.date}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Time</p>
                              <p className="text-gray-900">{order.time}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Amount</p>
                              <p className="text-gray-900 text-lg">₹{order.price}</p>
                            </div>
                          </div>

                          {order.paymentMethod && (
                            <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
                              <CreditCard className="w-4 h-4" />
                              <span>Paid via {order.paymentMethod}</span>
                            </div>
                          )}

                          {order.deliveryInstructions && (
                            <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                              <p className="text-sm text-gray-500 mb-1">Delivery Instructions</p>
                              <p className="text-gray-900">{order.deliveryInstructions}</p>
                            </div>
                          )}

                          <button
                            onClick={() => onViewOrder(order.id)}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                          >
                            <Eye className="w-5 h-5" />
                            Track Order
                          </button>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
