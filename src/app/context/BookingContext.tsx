import { createContext, useContext, useState, ReactNode } from 'react';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

interface Order {
  id: string;
  status: 'delivered' | 'in-transit' | 'pickup-done' | 'processing';
  serviceType: 'vehicle' | 'package';
  pickup: string;
  drop: string;
  date: string;
  time: string;
  type: string;
  price: number;
  packageSize?: string;
  vehicleType?: string;
  paymentMethod?: string;
  deliveryInstructions?: string;
}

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
  userProfile: UserProfile | null;
  setUserProfile: (profile: UserProfile) => void;
  orders: Order[];
  addOrder: (order: Order) => void;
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
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<Order[]>([
    // Sample orders for demonstration
    {
      id: 'SHYP7K2M9XP1A',
      status: 'delivered',
      serviceType: 'package',
      pickup: 'Andheri West, Mumbai',
      drop: 'Bandra East, Mumbai',
      date: '2026-01-10',
      time: '2:30 PM',
      type: 'Package - SMALL',
      price: 100,
      packageSize: 'small',
      paymentMethod: 'Credit Card',
      deliveryInstructions: 'Call before delivery',
    },
    {
      id: 'SHYP3N5L8WQ2B',
      status: 'in-transit',
      serviceType: 'vehicle',
      pickup: 'Powai, Mumbai',
      drop: 'Thane West, Mumbai',
      date: '2026-01-11',
      time: '11:45 AM',
      type: 'Vehicle - 2-WHEELER',
      price: 130,
      vehicleType: '2-wheeler',
      paymentMethod: 'UPI',
    },
  ]);

  const updateBookingData = (data: Partial<BookingData>) => {
    setBookingData((prev) => ({ ...prev, ...data }));
  };

  const resetBooking = () => {
    setBookingData(defaultBookingData);
    setCurrentStep(1);
  };

  const addOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
  };

  return (
    <BookingContext.Provider
      value={{
        bookingData,
        updateBookingData,
        currentStep,
        setCurrentStep,
        resetBooking,
        userProfile,
        setUserProfile,
        orders,
        addOrder,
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
