import { useEffect, useState } from 'react';
import { Mail, X, CheckCircle } from 'lucide-react';

interface EmailNotificationProps {
  type: 'registration' | 'login' | 'booking';
  email: string;
  bookingId?: string;
  onClose: () => void;
}

export function EmailNotification({ type, email, bookingId, onClose }: EmailNotificationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Fade in animation
    setTimeout(() => setIsVisible(true), 100);

    // Auto close after 5 seconds
    const timer = setTimeout(() => {
      handleClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  const getEmailContent = () => {
    switch (type) {
      case 'registration':
        return {
          title: 'Welcome to Let\'s Shyp! 🎉',
          message: `Thank you for registering with us. Your account has been created successfully. We're excited to serve you!`,
          preview: `Welcome aboard! Start booking your deliveries now.`
        };
      case 'login':
        return {
          title: 'Login Successful ✓',
          message: `You have successfully logged in to your Let's Shyp account.`,
          preview: `Welcome back! Your session is now active.`
        };
      case 'booking':
        return {
          title: 'Booking Confirmed! 📦',
          message: `Your booking has been confirmed. Booking ID: ${bookingId}`,
          preview: `We'll notify you when your driver is assigned. Track your order anytime.`
        };
      default:
        return { title: '', message: '', preview: '' };
    }
  };

  const content = getEmailContent();

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-300 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="bg-white rounded-2xl shadow-2xl border-2 border-green-500 max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-full p-2">
              <Mail className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-white font-semibold">Email Sent Successfully</p>
              <p className="text-green-100 text-sm">{email}</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="text-white hover:bg-white/20 p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{content.title}</h3>
              <p className="text-gray-700 mb-3">{content.message}</p>
              <p className="text-sm text-gray-600 italic">{content.preview}</p>
            </div>
          </div>

          {/* Email Preview Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
            <div className="flex items-center gap-2 mb-2">
              <Mail className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-semibold text-blue-900">EMAIL PREVIEW</span>
            </div>
            <div className="text-xs text-blue-800 space-y-1">
              <p><strong>From:</strong> noreply@letsshyp.com</p>
              <p><strong>To:</strong> {email}</p>
              <p><strong>Subject:</strong> {content.title}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
