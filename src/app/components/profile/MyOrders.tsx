import { motion } from 'motion/react';
import { Package, MapPin, Clock, Eye } from 'lucide-react';

interface MyOrdersProps {
  onViewOrder: (orderId: string) => void;
  onBackToHome: () => void;
}

export function MyOrders({ onViewOrder, onBackToHome }: MyOrdersProps) {
  // Mock order data
  const orders = [
    {
      id: 'SHYP7K2M9XP1A',
      status: 'delivered',
      pickup: 'Andheri West, Mumbai',
      drop: 'Bandra East, Mumbai',
      date: '2026-01-10',
      time: '2:30 PM',
      type: 'Package - SMALL',
      price: 100,
    },
    {
      id: 'SHYP3N5L8WQ2B',
      status: 'in-transit',
      pickup: 'Powai, Mumbai',
      drop: 'Thane West, Mumbai',
      date: '2026-01-11',
      time: '11:45 AM',
      type: 'Vehicle - 2-WHEELER',
      price: 130,
    },
    {
      id: 'SHYP9R4T6YZ3C',
      status: 'pickup-done',
      pickup: 'Worli, Mumbai',
      drop: 'Juhu, Mumbai',
      date: '2026-01-11',
      time: '4:15 PM',
      type: 'Package - MEDIUM',
      price: 170,
    },
  ];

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 pt-32 pb-16">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl mb-2 text-blue-900">
                My Orders
              </h1>
              <p className="text-gray-600">View and track all your deliveries</p>
            </div>
            <button
              onClick={onBackToHome}
              className="px-6 py-3 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Back to Home
            </button>
          </div>

          {/* Orders List */}
          <div className="space-y-6">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  {/* Left - Order Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <Package className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-lg text-gray-900 mb-1">
                          Order #{order.id}
                        </h3>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <span>{order.date}</span>
                          <span>•</span>
                          <span>{order.time}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Pickup</p>
                          <p className="text-sm text-gray-900">{order.pickup}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Drop</p>
                          <p className="text-sm text-gray-900">{order.drop}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">{order.type}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-blue-600">₹{order.price}</span>
                    </div>
                  </div>

                  {/* Right - Status & Actions */}
                  <div className="flex flex-col items-end gap-4">
                    <span
                      className={`px-4 py-2 rounded-full text-sm border-2 ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {getStatusText(order.status)}
                    </span>
                    <button
                      onClick={() => onViewOrder(order.id)}
                      className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                    >
                      <Eye className="w-5 h-5" />
                      <span>Track Order</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Empty State (if no orders) */}
          {orders.length === 0 && (
            <motion.div
              className="bg-white rounded-3xl shadow-lg p-16 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Package className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl mb-3 text-gray-900">
                No Orders Yet
              </h3>
              <p className="text-gray-600 mb-8">
                Start your first delivery with Let's Shyp
              </p>
              <button
                onClick={onBackToHome}
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg"
              >
                Book Your First Order
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
