import { createContext, useContext, useState, ReactNode } from 'react';

interface BookingData {
  serviceType: 'vehicle' | 'package';
  pickupAddress: string;
  dropAddress: string;
  deliveryInstructions: string;
  packageSize?: 'small' | 'medium' | 'large';
  packageWeight?: number;
  vehicleType?: '2-wheeler' | '3-wheeler' | 'mini-truck';
  userName: string;
  userPhone: string;
  userEmail: string;
  estimatedPrice?: number;
  bookingId?: string;
}

interface BookingContextType {
  bookingData: BookingData;
  updateBookingData: (data: Partial<BookingData>) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  resetBooking: () => void;
}

const defaultBookingData: BookingData = {
  serviceType: 'vehicle',
  pickupAddress: '',
  dropAddress: '',
  deliveryInstructions: '',
  userName: '',
  userPhone: '',
  userEmail: '',
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookingData, setBookingData] = useState<BookingData>(defaultBookingData);
  const [currentStep, setCurrentStep] = useState(1);

  const updateBookingData = (data: Partial<BookingData>) => {
    setBookingData((prev) => ({ ...prev, ...data }));
  };

  const resetBooking = () => {
    setBookingData(defaultBookingData);
    setCurrentStep(1);
  };

  return (
    <BookingContext.Provider
      value={{
        bookingData,
        updateBookingData,
        currentStep,
        setCurrentStep,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return context;
}
