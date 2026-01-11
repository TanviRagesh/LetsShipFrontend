import { useState } from 'react';
import { Truck, User, Menu, Globe, ShoppingBag, Home } from 'lucide-react';

interface HeaderProps {
  onLogin?: () => void;
  onBookOrder?: () => void;
  onMyOrders?: () => void;
  onMyProfile?: () => void;
  onBackToHome?: () => void;
  isAuthenticated?: boolean;
  showBackButton?: boolean;
}

export function Header({ onLogin, onBookOrder, onMyOrders, onMyProfile, onBackToHome, isAuthenticated = false, showBackButton = false }: HeaderProps) {
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showExitDialog, setShowExitDialog] = useState(false);

  const handleBackToHome = () => {
    if (showBackButton) {
      setShowExitDialog(true);
    } else if (onBackToHome) {
      onBackToHome();
    }
  };

  const confirmExit = () => {
    setShowExitDialog(false);
    if (onBackToHome) {
      onBackToHome();
    }
  };

  const handleNavClick = (sectionId: string) => {
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
              <Truck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl text-blue-900">
                Let's Shyp
              </h1>
              <p className="text-xs text-gray-500">Fast & Reliable</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {showBackButton && (
              <button 
                onClick={handleBackToHome} 
                className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors cursor-pointer font-medium"
              >
                <Home className="w-5 h-5" />
                Back to Home
              </button>
            )}
            <button onClick={() => handleNavClick('services')} className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
              Services
            </button>
            <button onClick={() => handleNavClick('how-it-works')} className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
              How It Works
            </button>
            <button onClick={() => handleNavClick('benefits')} className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
              Benefits
            </button>
            <button onClick={() => handleNavClick('faq')} className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
              FAQ
            </button>
            {!isAuthenticated && (
              <button
                onClick={onLogin}
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                Login / Register
              </button>
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Globe className="w-5 h-5 text-gray-700" />
                <span className="text-sm text-gray-700">{language === 'en' ? 'EN' : 'हिं'}</span>
              </button>
              
              {showLangMenu && (
                <div className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-200 py-2 min-w-[140px]">
                  <button
                    onClick={() => {
                      setLanguage('en');
                      setShowLangMenu(false);
                    }}
                    className={`w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors ${
                      language === 'en' ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => {
                      setLanguage('hi');
                      setShowLangMenu(false);
                    }}
                    className={`w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors ${
                      language === 'hi' ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
                    }`}
                  >
                    हिंदी (Hindi)
                  </button>
                </div>
              )}
            </div>

            {/* My Orders (if authenticated) */}
            {isAuthenticated && (
              <button
                onClick={onMyOrders}
                className="hidden md:flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>My Orders</span>
              </button>
            )}

            {/* Login/Profile */}
            {!isAuthenticated ? (
              <button
                onClick={onLogin}
                className="hidden md:flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                <User className="w-5 h-5" />
                <span>Login</span>
              </button>
            ) : (
              <button
                onClick={onMyProfile}
                className="hidden md:flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <span>Profile</span>
              </button>
            )}

            {/* Book Order */}
            <button
              onClick={onBookOrder}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2.5 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg"
            >
              Book Order
            </button>

            <button className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Exit Confirmation Dialog */}
      {showExitDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <Home className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Leave Booking?</h3>
            </div>
            
            <p className="text-gray-600 mb-6">
              Do you want to stop proceeding with your booking? Your progress will be lost.
            </p>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowExitDialog(false)}
                className="flex-1 px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmExit}
                className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium hover:from-blue-700 hover:to-blue-800 transition-all shadow-md"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
