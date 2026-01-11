import { useEffect, useState } from 'react';
import { CheckCircle, MapPin, Package, Clock, Mail, Copy } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { EmailNotification } from '../EmailNotification';

interface ConfirmationProps {
  onBookAnother: () => void;
  onTrackOrder?: () => void;
}

export function Confirmation({ onBookAnother, onTrackOrder }: ConfirmationProps) {
  const { bookingData, updateBookingData, addOrder, userProfile } = useBooking();
  const [showEmailNotification, setShowEmailNotification] = useState(false);

  useEffect(() => {
    // Generate booking ID
    const bookingId = `SHYP${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    updateBookingData({ bookingId });
    
    // Add order to user's order history
    const newOrder = {
      id: bookingId,
      status: 'processing' as const,
      serviceType: bookingData.serviceType,
      pickup: bookingData.pickupAddress,
      drop: bookingData.dropAddress,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      type: `${bookingData.serviceType === 'package' ? 'Package' : 'Vehicle'} - ${bookingData.packageSize?.toUpperCase() || bookingData.vehicleType?.toUpperCase() || 'STANDARD'}`,
      price: bookingData.estimatedPrice || 0,
      packageSize: bookingData.packageSize,
      vehicleType: bookingData.vehicleType,
      paymentMethod: 'Card',
      deliveryInstructions: bookingData.deliveryInstructions,
    };
    
    addOrder(newOrder);
    
    // Show email notification after booking is confirmed
    setTimeout(() => {
      setShowEmailNotification(true);
    }, 1000);
  }, [updateBookingData, bookingData, addOrder]);

  const copyBookingId = () => {
    if (bookingData.bookingId) {
      navigator.clipboard.writeText(bookingData.bookingId);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 pt-8 pb-16">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Success Animation */}
          <div className="text-center mb-12">
            <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-20 h-20 text-green-600" />
            </div>
            <h1 className="text-5xl mb-4 text-blue-900">
              Your Delivery is Confirmed!
            </h1>
            <p className="text-xl text-gray-600">
              We've received your booking and will notify you shortly
            </p>
          </div>

          {/* Booking Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Left - Details */}
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <h2 className="text-2xl mb-6 text-blue-900">
                Booking Details
              </h2>

              <div className="space-y-5">
                <div className="p-4 bg-blue-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-2">Booking ID</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xl text-blue-600">{bookingData.bookingId}</p>
                    <button
                      onClick={copyBookingId}
                      className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
                      title="Copy booking ID"
                    >
                      <Copy className="w-5 h-5 text-blue-600" />
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-start gap-3 mb-4">
                    <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Pickup</p>
                      <p className="text-gray-900">{bookingData.pickupAddress}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-yellow-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Drop</p>
                      <p className="text-gray-900">{bookingData.dropAddress}</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl flex items-center gap-3">
                  <Package className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Service</p>
                    <p className="text-gray-900">
                      {bookingData.serviceType === 'package'
                        ? `Package Delivery - ${bookingData.packageSize?.toUpperCase()}`
                        : `Express Vehicle - ${bookingData.vehicleType?.toUpperCase()}`}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Estimated Delivery</p>
                    <p className="text-gray-900">
                      {bookingData.serviceType === 'vehicle'
                        ? 'Same day (2-4 hours)'
                        : '24-48 hours'}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl text-white">
                  <p className="text-blue-100 mb-1">Total Paid</p>
                  <p className="text-3xl">₹{bookingData.estimatedPrice}</p>
                </div>
              </div>
            </div>

            {/* Right - Email Preview & Actions */}
            <div className="space-y-6">
              {/* Email Confirmation Preview */}
              <div className="bg-white rounded-3xl shadow-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Mail className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl text-blue-900">
                    Confirmation Email Sent
                  </h3>
                </div>

                <div className="border-2 border-gray-200 rounded-xl p-5 bg-gray-50">
                  <div className="text-sm space-y-3">
                    <div className="pb-3 border-b border-gray-300">
                      <p className="text-gray-600">To: {bookingData.userEmail}</p>
                      <p className="text-blue-900 mt-1">
                        Subject: Your Let's Shyp booking is confirmed
                      </p>
                    </div>
                    
                    <div className="space-y-2 text-gray-700">
                      <p>Hi {bookingData.userName},</p>
                      <p>
                        Your delivery booking has been confirmed. We'll notify you once the
                        delivery partner is assigned.
                      </p>
                      <div className="p-3 bg-blue-50 rounded-lg my-3">
                        <p className="text-xs text-gray-600">Booking ID</p>
                        <p className="text-blue-600">{bookingData.bookingId}</p>
                      </div>
                      <p className="text-xs text-gray-600">
                        Track your delivery at letsshyp.com/track
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-4 bg-green-50 rounded-xl">
                  <p className="text-sm text-green-800">
                    ✅ Confirmation sent to {bookingData.userEmail}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="bg-white rounded-3xl shadow-2xl p-8">
                <h3 className="text-xl mb-6 text-blue-900">
                  What's Next?
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3 text-sm">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-blue-600">1</span>
                    </div>
                    <p className="text-gray-700">
                      We'll assign a delivery partner shortly
                    </p>
                  </div>
                  <div className="flex items-start gap-3 text-sm">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-blue-600">2</span>
                    </div>
                    <p className="text-gray-700">
                      Track your delivery in real-time via SMS link
                    </p>
                  </div>
                  <div className="flex items-start gap-3 text-sm">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-blue-600">3</span>
                    </div>
                    <p className="text-gray-700">
                      Get notified when delivery is complete
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={onTrackOrder}
                    className="flex-1 border-2 border-blue-600 text-blue-600 py-4 rounded-xl hover:bg-blue-50 transition-colors font-medium"
                  >
                    Track Order
                  </button>
                  <button
                    onClick={onBookAnother}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg font-medium"
                  >
                    Book Another
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Email Notification */}
      {showEmailNotification && userProfile && (
        <EmailNotification
          type="booking"
          email={userProfile.email}
          bookingId={bookingData.bookingId}
          onClose={() => setShowEmailNotification(false)}
        />
      )}
    </div>
  );
}
