import { useState } from 'react';
import { motion } from 'motion/react';
import { Package, Bike, Truck, Boxes } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';

interface PackageDetailsProps {
  onNext: () => void;
  onBack: () => void;
}

export function PackageDetails({ onNext, onBack }: PackageDetailsProps) {
  const { bookingData, updateBookingData } = useBooking();
  const [packageSize, setPackageSize] = useState<'small' | 'medium' | 'large' | null>(
    bookingData.packageSize || null
  );
  const [vehicleType, setVehicleType] = useState<'2-wheeler' | '3-wheeler' | 'mini-truck' | null>(
    bookingData.vehicleType || null
  );
  const [weight, setWeight] = useState(bookingData.packageWeight || 1);

  const packageSizes = [
    {
      id: 'small' as const,
      title: 'Small',
      description: 'Up to 5kg',
      icon: Package,
      price: '₹50',
    },
    {
      id: 'medium' as const,
      title: 'Medium',
      description: 'Up to 20kg',
      icon: Package,
      price: '₹120',
    },
    {
      id: 'large' as const,
      title: 'Large',
      description: 'Up to 50kg',
      icon: Boxes,
      price: '₹250',
    },
  ];

  const vehicleTypes = [
    {
      id: '2-wheeler' as const,
      title: '2-Wheeler',
      description: 'Up to 5kg',
      icon: Bike,
      price: '₹80',
    },
    {
      id: '3-wheeler' as const,
      title: '3-Wheeler',
      description: 'Up to 100kg',
      icon: Truck,
      price: '₹150',
    },
    {
      id: 'mini-truck' as const,
      title: 'Mini Truck',
      description: 'Up to 500kg',
      icon: Truck,
      price: '₹350',
    },
  ];

  const handleContinue = () => {
    if (bookingData.serviceType === 'package') {
      updateBookingData({ packageSize, packageWeight: weight });
    } else {
      updateBookingData({ vehicleType });
    }
    onNext();
  };

  const isValid =
    bookingData.serviceType === 'package' ? packageSize !== null : vehicleType !== null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 pt-32 pb-16">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl mb-2 text-blue-900">
            {bookingData.serviceType === 'package' ? 'Select Package Size' : 'Choose Vehicle Type'}
          </h2>
          <p className="text-gray-600 mb-8">
            {bookingData.serviceType === 'package'
              ? 'Pick the right size for your package'
              : 'Select the vehicle that suits your delivery'}
          </p>

          {bookingData.serviceType === 'package' ? (
            <>
              {/* Package Sizes */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {packageSizes.map((pkg) => (
                  <motion.button
                    key={pkg.id}
                    onClick={() => setPackageSize(pkg.id)}
                    className={`p-6 rounded-2xl border-2 transition-all text-left ${
                      packageSize === pkg.id
                        ? 'border-blue-600 bg-blue-50 shadow-lg scale-105'
                        : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                    }`}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                        packageSize === pkg.id ? 'bg-blue-600' : 'bg-gray-100'
                      }`}
                    >
                      <pkg.icon
                        className={`w-6 h-6 ${
                          packageSize === pkg.id ? 'text-white' : 'text-gray-600'
                        }`}
                      />
                    </div>
                    <h3 className="text-xl mb-1 text-gray-900">{pkg.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{pkg.description}</p>
                    <p className="text-2xl text-blue-600">{pkg.price}</p>
                  </motion.button>
                ))}
              </div>

              {/* Weight Input */}
              <div className="mb-8">
                <label className="block text-sm mb-2 text-gray-700">
                  Package Weight (kg)
                </label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  min="0.1"
                  max="50"
                  step="0.1"
                  className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
                />
              </div>
            </>
          ) : (
            /* Vehicle Types */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {vehicleTypes.map((vehicle) => (
                <motion.button
                  key={vehicle.id}
                  onClick={() => setVehicleType(vehicle.id)}
                  className={`p-6 rounded-2xl border-2 transition-all text-left ${
                    vehicleType === vehicle.id
                      ? 'border-blue-600 bg-blue-50 shadow-lg scale-105'
                      : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                  }`}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                      vehicleType === vehicle.id ? 'bg-blue-600' : 'bg-gray-100'
                    }`}
                  >
                    <vehicle.icon
                      className={`w-6 h-6 ${
                        vehicleType === vehicle.id ? 'text-white' : 'text-gray-600'
                      }`}
                    />
                  </div>
                  <h3 className="text-xl mb-1 text-gray-900">{vehicle.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{vehicle.description}</p>
                  <p className="text-2xl text-blue-600">{vehicle.price}</p>
                </motion.button>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-4">
            <button
              onClick={onBack}
              className="px-8 py-4 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleContinue}
              disabled={!isValid}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              View Price
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
