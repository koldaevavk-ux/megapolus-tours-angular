// User Model
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  passport: string;
  passportIssueDate: string;
  avatar: string;
}

// Tour Model
export interface Tour {
  id: string;
  destination: string;
  hotel: string;
  startDate: string;
  endDate: string;
  nights: number;
  travelers: number;
  price: number;
  paid: number;
  remaining: number;
  status: TourStatus;
  bookingNumber: string;
  imageUrl: string;
  description: string;
  room: string;
  meal: string;
  transfer: boolean;
}

export type TourStatus =
  | 'booked'
  | 'awaiting_payment'
  | 'paid'
  | 'travelling'
  | 'completed'
  | 'cancelled';

export interface TourStatusConfig {
  label: string;
  color: string;
  icon: string;
}

// Document Model
export interface Document {
  id: string;
  relatedTourId?: string;
  type: DocumentType;
  name: string;
  date: string;
  size: string;
  url: string;
}

export type DocumentType =
  | 'contract'
  | 'voucher'
  | 'insurance'
  | 'memo'
  | 'ticket';

export interface DocumentTypeConfig {
  label: string;
  icon: string;
  color: string;
}

// Message Model
export interface Message {
  id: number;
  from: 'manager' | 'client';
  fromName: string;
  text: string;
  timestamp: string;
  read: boolean;
}

// Notification Model
export interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  date: string;
  read: boolean;
  icon: string;
}

export type NotificationType = 'document' | 'payment' | 'info' | 'promo';
