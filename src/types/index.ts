export interface User {
  id: string;
  email: string;
  name: string;
  bio?: string;
  location?: string;
  interests?: string; // Comma separated
  photoUrl?: string;
  createdAt: string;
}

export interface TripRequest {
  id: string;
  senderId: string;
  receiverId: string;
  status: 'PENDING' | 'ACCEPTED' | 'DECLINED';
  message?: string;
  createdAt: string;
  sender: User;
  receiver: User;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
  read: boolean;
}
