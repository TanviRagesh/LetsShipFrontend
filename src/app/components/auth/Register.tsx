import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, Lock, Truck, MapPin, Building, AlertCircle } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { isValidEmail, isValidPhone, isValidPassword, getEmailError, getPhoneError, getPasswordError, getNameError } from '../../utils/validation';
import { EmailNotification } from '../EmailNotification';

interface RegisterProps {
  onRegister: () => void;
  onSwitchToLogin: () => void;
}

export function Register({ onRegister, onSwitchToLogin }: RegisterProps) {
  const { setUserProfile } = useBooking();
  const [showEmailNotification, setShowEmailNotification] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (field: string, value: string): string | null => {
    switch (field) {
      case 'name':
        return getNameError(value);
      case 'email':
        return getEmailError(value);
      case 'phone':
        return getPhoneError(value);
      case 'password':
        return getPasswordError(value);
      default:
        return null;
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    
    // Real-time validation for touched fields
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors((prev) => ({
        ...prev,
        [field]: error || '',
      }));
    }
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field as keyof typeof formData]);
    setErrors((prev) => ({
      ...prev,
      [field]: error || '',
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    // Only validate required fields
    if (getNameError(formData.name)) newErrors.name = getNameError(formData.name) || '';
    if (getEmailError(formData.email)) newErrors.email = getEmailError(formData.email) || '';
    if (getPhoneError(formData.phone)) newErrors.phone = getPhoneError(formData.phone) || '';
    if (getPasswordError(formData.password)) newErrors.password = getPasswordError(formData.password) || '';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      console.log('Form validation failed:', errors);
      return;
    }
    
    // Clean phone number - remove leading 0
    const cleanPhone = formData.phone.replace(/^0+/, '').replace(/\s|-/g, '');
    
    // Save user profile to context
    setUserProfile({
      name: formData.name,
      email: formData.email,
      phone: cleanPhone,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zipCode,
    });

    // Show email notification
    setShowEmailNotification(true);
    
    // Proceed to next screen after showing notification
    setTimeout(() => {
      onRegister();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Illustration */}
        <motion.div
          className="hidden lg:block"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1626253274763-bdabe2f097c5?w=600&h=600&fit=crop"
              alt="Package Delivery"
              className="rounded-3xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent rounded-3xl" />
            <div className="absolute bottom-8 left-8 right-8">
              <h3 className="text-3xl text-white mb-2">
                Start Shipping Today
              </h3>
              <p className="text-white/90">
                Create your account in seconds
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Register Form */}
        <motion.div
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
              <Truck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl text-blue-900">Let's Shyp</h2>
              <p className="text-sm text-gray-500">Get started</p>
            </div>
          </div>

          <h3 className="text-3xl mb-2 text-blue-900">
            Create your account
          </h3>
          <p className="text-gray-600 mb-8">
            Join thousands of happy customers
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm mb-2 text-gray-700">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  onBlur={() => handleBlur('name')}
                  placeholder="Enter your full name"
                  className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 focus:outline-none transition-colors ${
                    errors.name && touched.name ? 'border-red-500 focus:border-red-600' : 'border-gray-200 focus:border-blue-600'
                  }`}
                  required
                />
              </div>
              {errors.name && touched.name && (
                <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {errors.name}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  placeholder="Enter your email"
                  className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 focus:outline-none transition-colors ${
                    errors.email && touched.email ? 'border-red-500 focus:border-red-600' : 'border-gray-200 focus:border-blue-600'
                  }`}
                  required
                />
              </div>
              {errors.email && touched.email && (
                <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {errors.email}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700">
                Phone Number (10 digits)
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                  onBlur={() => handleBlur('phone')}
                  placeholder="Enter 10-digit phone number"
                  className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 focus:outline-none transition-colors ${
                    errors.phone && touched.phone ? 'border-red-500 focus:border-red-600' : 'border-gray-200 focus:border-blue-600'
                  }`}
                  required
                />
              </div>
              {errors.phone && touched.phone && (
                <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {errors.phone}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  onBlur={() => handleBlur('password')}
                  placeholder="Create a password"
                  className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 focus:outline-none transition-colors ${
                    errors.password && touched.password ? 'border-red-500 focus:border-red-600' : 'border-gray-200 focus:border-blue-600'
                  }`}
                  required
                />
              </div>
              {errors.password && touched.password && (
                <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {errors.password}
                </div>
              )}
              {!errors.password && formData.password && (
                <p className="mt-2 text-xs text-green-600">✓ Password is strong</p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700">
                Address
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  placeholder="Enter your address"
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2 text-gray-700">
                  City
                </label>
                <div className="relative">
                  <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                    placeholder="City"
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">
                  State
                </label>
                <input
                  type="text"
                  value={formData.state}
                  onChange={(e) => handleChange('state', e.target.value)}
                  placeholder="State"
                  className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700">
                ZIP Code
              </label>
              <input
                type="text"
                value={formData.zipCode}
                onChange={(e) => handleChange('zipCode', e.target.value)}
                placeholder="Enter ZIP code"
                className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Register & Continue
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <button
                onClick={onSwitchToLogin}
                className="text-blue-600 hover:text-blue-700"
              >
                Login
              </button>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Email Notification */}
      {showEmailNotification && (
        <EmailNotification
          type="registration"
          email={formData.email}
          onClose={() => setShowEmailNotification(false)}
        />
      )}
    </div>
  );
}
