import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CreditCard, Loader2 } from 'lucide-react';

interface PaymentProps {
  onSuccess: () => void;
}

export function Payment({ onSuccess }: PaymentProps) {
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handlePayment = () => {
    setProcessing(true);
    setProgress(0);
  };

  useEffect(() => {
    if (processing) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              onSuccess();
            }, 500);
            return 100;
          }
          return prev + 10;
        });
      }, 200);

      return () => clearInterval(interval);
    }
  }, [processing, onSuccess]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 flex items-center justify-center p-6 pt-32">
      <motion.div
        className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {!processing ? (
          <>
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="text-3xl mb-2 text-blue-900">
                Dummy Payment Gateway
              </h2>
              <p className="text-gray-600">
                This is a simulated payment for demo purposes
              </p>
            </div>

            <div className="p-6 bg-blue-50 rounded-2xl mb-6">
              <p className="text-sm text-gray-600 mb-2">Amount to Pay</p>
              <p className="text-4xl text-blue-600">₹150</p>
            </div>

            <div className="mb-6">
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                <p className="text-sm text-yellow-800">
                  ⚠️ This is a demo payment. No actual transaction will be processed.
                </p>
              </div>
            </div>

            <button
              onClick={handlePayment}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-5 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-lg"
            >
              Click to Pay
            </button>
          </>
        ) : (
          <div className="text-center py-12">
            <motion.div
              className="w-20 h-20 mx-auto mb-6"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Loader2 className="w-20 h-20 text-blue-600" />
            </motion.div>

            <h3 className="text-2xl mb-4 text-blue-900">
              Processing Payment...
            </h3>

            <div className="max-w-xs mx-auto">
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-600 to-blue-700"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-2">{progress}% Complete</p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
