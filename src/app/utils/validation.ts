// Email validation
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const getEmailError = (email: string): string | null => {
  if (!email) return 'Email is required';
  if (!isValidEmail(email)) return 'Please enter a valid email address';
  return null;
};

// Phone validation for Indian phone numbers
export const isValidPhone = (phone: string): boolean => {
  // Remove any leading 0, spaces, dashes
  let cleanPhone = phone.replace(/^0+/, '').replace(/\s|-/g, '');
  
  // Should be 10 digits starting with 6-9
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(cleanPhone);
};

export const getPhoneError = (phone: string): string | null => {
  if (!phone) return 'Phone number is required';
  
  // Remove leading 0, spaces, dashes for validation
  let cleanPhone = phone.replace(/^0+/, '').replace(/\s|-/g, '');
  
  if (cleanPhone.length < 10) return 'Phone number must be 10 digits';
  if (cleanPhone.length > 10) return 'Phone number must be 10 digits';
  if (!isValidPhone(phone)) return 'Phone number must start with 6-9';
  
  return null;
};

// Password validation
export const isValidPassword = (password: string): boolean => {
  // Minimum 6 characters, at least one uppercase, one lowercase, one digit
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/;
  return passwordRegex.test(password);
};

export const getPasswordError = (password: string): string | null => {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters long';
  if (!/[a-z]/.test(password)) return 'Password must contain at least one lowercase letter';
  if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter';
  if (!/\d/.test(password)) return 'Password must contain at least one digit';
  return null;
};

// Name validation
export const isValidName = (name: string): boolean => {
  return name.trim().length >= 3 && name.trim().length <= 50;
};

export const getNameError = (name: string): string | null => {
  if (!name) return 'Full name is required';
  if (name.trim().length < 3) return 'Name must be at least 3 characters';
  if (name.trim().length > 50) return 'Name must not exceed 50 characters';
  return null;
};
