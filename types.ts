export type UserRole = 'teacher' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  isOnline: boolean;
  lastSeen?: Date;
}

export interface Student extends User {
  role: 'student';
  enrolledCourses: string[];
  grade?: string;
}

export interface Teacher extends User {
  role: 'teacher';
  subject: string;
  bio?: string;
  totalStudents: number;
}

export interface VideoRoom {
  id: string;
  name: string;
  hostId: string;
  participants: string[];
  isActive: boolean;
  type: 'one-on-one' | 'group';
  createdAt: Date;
  maxParticipants: number;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: Date;
  roomId: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  teacherId: string;
  enrolledStudents: string[];
  schedule: string;
  thumbnail?: string;
}
