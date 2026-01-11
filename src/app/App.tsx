import { useState } from 'react';
import { BookingProvider, useBooking } from './context/BookingContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Services } from './components/Services';
import { Benefits } from './components/Benefits';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Login } from './components/auth/Login';
import { Register } from './components/auth/Register';
import { StepIndicator } from './components/booking/StepIndicator';
import { PickupDrop } from './components/booking/PickupDrop';
import { PackageDetails } from './components/booking/PackageDetails';
import { PricingSummary } from './components/booking/PricingSummary';
import { Checkout } from './components/booking/Checkout';
import { Payment } from './components/booking/Payment';
import { Confirmation } from './components/booking/Confirmation';
import { MyOrders } from './components/profile/MyOrders';
import { OrderTracking } from './components/profile/OrderTracking';
import { Profile } from './components/profile/Profile';

type Screen =
  | 'home'
  | 'login'
  | 'register'
  | 'pickup-drop'
  | 'package-details'
  | 'pricing'
  | 'checkout'
  | 'payment'
  | 'confirmation'
  | 'my-orders'
  | 'order-tracking'
  | 'profile';

function AppContent() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string>('');
  const { setCurrentStep, resetBooking, orders } = useBooking();

  const handleStartBooking = () => {
    if (!isAuthenticated) {
      setCurrentScreen('login');
    } else {
      setCurrentScreen('pickup-drop');
      setCurrentStep(1);
    }
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentScreen('pickup-drop');
    setCurrentStep(1);
  };

  const handleRegister = () => {
    setIsAuthenticated(true);
    setCurrentScreen('pickup-drop');
    setCurrentStep(1);
  };

  const handleBookAnother = () => {
    resetBooking();
    setCurrentScreen('pickup-drop');
    setCurrentStep(1);
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    resetBooking();
  };

  const handleMyOrders = () => {
    setCurrentScreen('my-orders');
  };

  const handleMyProfile = () => {
    setCurrentScreen('profile');
  };

  const handleViewOrder = (orderId: string) => {
    setSelectedOrderId(orderId);
    setCurrentScreen('order-tracking');
  };

  const handleLoginClick = () => {
    setCurrentScreen('login');
  };

  const handleBookOrderClick = () => {
    handleStartBooking();
  };

  // Render different screens
  if (currentScreen === 'login') {
    return (
      <Login
        onLogin={handleLogin}
        onSwitchToRegister={() => setCurrentScreen('register')}
      />
    );
  }

  if (currentScreen === 'register') {
    return (
      <Register
        onRegister={handleRegister}
        onSwitchToLogin={() => setCurrentScreen('login')}
      />
    );
  }

  if (currentScreen === 'my-orders') {
    return (
      <>
        <Header
          onLogin={handleLoginClick}
          onBookOrder={handleBookOrderClick}
          onMyOrders={handleMyOrders}
          onMyProfile={handleMyProfile}
          isAuthenticated={isAuthenticated}
        />
        <MyOrders onViewOrder={handleViewOrder} onBackToHome={handleBackToHome} />
        <Footer />
      </>
    );
  }

  if (currentScreen === 'order-tracking') {
    return (
      <>
        <Header
          onLogin={handleLoginClick}
          onBookOrder={handleBookOrderClick}
          onMyOrders={handleMyOrders}
          onMyProfile={handleMyProfile}
          isAuthenticated={isAuthenticated}
        />
        <OrderTracking orderId={selectedOrderId} onBack={() => setCurrentScreen('my-orders')} />
        <Footer />
      </>
    );
  }

  if (currentScreen === 'profile') {
    return (
      <>
        <Header
          onLogin={handleLoginClick}
          onBookOrder={handleBookOrderClick}
          onMyOrders={handleMyOrders}
          onMyProfile={handleMyProfile}
          isAuthenticated={isAuthenticated}
        />
        <Profile
          onBackToHome={handleBackToHome}
          onViewOrder={handleViewOrder}
          onEditProfile={() => {
            // Future: Add edit profile functionality
            alert('Edit profile functionality coming soon!');
          }}
        />
        <Footer />
      </>
    );
  }

  if (currentScreen === 'home') {
    return (
      <>
        <Header
          onLogin={handleLoginClick}
          onBookOrder={handleBookOrderClick}
          onMyOrders={handleMyOrders}
          onMyProfile={handleMyProfile}
          isAuthenticated={isAuthenticated}
        />
        <main className="pt-20">
          <Hero onStartBooking={handleStartBooking} />
          <HowItWorks />
          <Services onGetStarted={handleStartBooking} />
          <Benefits />
          <FAQ />
        </main>
        <Footer />
      </>
    );
  }

  if (currentScreen === 'pickup-drop') {
    return (
      <>
        <Header
          onLogin={handleLoginClick}
          onBookOrder={handleBookOrderClick}
          onMyOrders={handleMyOrders}
          onMyProfile={handleMyProfile}
          isAuthenticated={isAuthenticated}
          showBackButton={true}
          onBackToHome={handleBackToHome}
        />
        <StepIndicator />
        <PickupDrop
          onNext={() => {
            setCurrentScreen('package-details');
            setCurrentStep(2);
          }}
        />
        <Footer />
      </>
    );
  }

  if (currentScreen === 'package-details') {
    return (
      <>
        <Header
          onLogin={handleLoginClick}
          onBookOrder={handleBookOrderClick}
          onMyOrders={handleMyOrders}
          onMyProfile={handleMyProfile}
          isAuthenticated={isAuthenticated}
          showBackButton={true}
          onBackToHome={handleBackToHome}
        />
        <StepIndicator />
        <PackageDetails
          onNext={() => {
            setCurrentScreen('pricing');
            setCurrentStep(2);
          }}
          onBack={() => {
            setCurrentScreen('pickup-drop');
            setCurrentStep(1);
          }}
        />
        <Footer />
      </>
    );
  }

  if (currentScreen === 'pricing') {
    return (
      <>
        <Header
          onLogin={handleLoginClick}
          onBookOrder={handleBookOrderClick}
          onMyOrders={handleMyOrders}
          onMyProfile={handleMyProfile}
          isAuthenticated={isAuthenticated}
          showBackButton={true}
          onBackToHome={handleBackToHome}
        />
        <StepIndicator />
        <PricingSummary
          onNext={() => {
            setCurrentScreen('checkout');
            setCurrentStep(3);
          }}
          onBack={() => {
            setCurrentScreen('package-details');
            setCurrentStep(2);
          }}
        />
        <Footer />
      </>
    );
  }

  if (currentScreen === 'checkout') {
    return (
      <>
        <Header
          onLogin={handleLoginClick}
          onBookOrder={handleBookOrderClick}
          onMyOrders={handleMyOrders}
          onMyProfile={handleMyProfile}
          isAuthenticated={isAuthenticated}
          showBackButton={true}
          onBackToHome={handleBackToHome}
        />
        <StepIndicator />
        <Checkout
          onNext={() => {
            setCurrentScreen('payment');
            setCurrentStep(3);
          }}
          onBack={() => {
            setCurrentScreen('pricing');
            setCurrentStep(2);
          }}
        />
        <Footer />
      </>
    );
  }

  if (currentScreen === 'payment') {
    return (
      <>
        <Header
          onLogin={handleLoginClick}
          onBookOrder={handleBookOrderClick}
          onMyOrders={handleMyOrders}
          onMyProfile={handleMyProfile}
          isAuthenticated={isAuthenticated}
          showBackButton={true}
          onBackToHome={handleBackToHome}
        />
        <StepIndicator />
        <Payment
          onSuccess={() => {
            setCurrentScreen('confirmation');
            setCurrentStep(3);
          }}
        />
      </>
    );
  }

  if (currentScreen === 'confirmation') {
    return (
      <>
        <Header
          onLogin={handleLoginClick}
          onBookOrder={handleBookOrderClick}
          onMyOrders={handleMyOrders}
          onMyProfile={handleMyProfile}
          isAuthenticated={isAuthenticated}
        />
        <Confirmation
          onBookAnother={handleBookAnother}
          onTrackOrder={() => {
            setCurrentScreen('order-tracking');
            setSelectedOrderId(selectedOrderId || (orders && orders.length > 0 ? orders[0].id : ''));
          }}
        />
        <Footer />
      </>
    );
  }

  return null;
}

export default function App() {
  return (
    <BookingProvider>
      <div className="min-h-screen bg-white">
        <AppContent />
      </div>
    </BookingProvider>
  );
}
