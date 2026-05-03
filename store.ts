import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Student, Teacher, VideoRoom, Message } from './types';

// Mock data for demonstration
const mockStudents: Student[] = [
  {
    id: 'student-1',
    name: 'Ahmed Khan',
    email: 'ahmed@student.edu',
    role: 'student',
    isOnline: true,
    enrolledCourses: ['course-1', 'course-2'],
    grade: 'Grade 10',
    avatar: '',
  },
  {
    id: 'student-2',
    name: 'Fatima Ali',
    email: 'fatima@student.edu',
    role: 'student',
    isOnline: true,
    enrolledCourses: ['course-1'],
    grade: 'Grade 11',
    avatar: '',
  },
  {
    id: 'student-3',
    name: 'Muhammad Hassan',
    email: 'hassan@student.edu',
    role: 'student',
    isOnline: false,
    lastSeen: new Date(Date.now() - 3600000),
    enrolledCourses: ['course-1', 'course-2'],
    grade: 'Grade 10',
    avatar: '',
  },
  {
    id: 'student-4',
    name: 'Aisha Malik',
    email: 'aisha@student.edu',
    role: 'student',
    isOnline: true,
    enrolledCourses: ['course-2'],
    grade: 'Grade 12',
    avatar: '',
  },
  {
    id: 'student-5',
    name: 'Omar Farooq',
    email: 'omar@student.edu',
    role: 'student',
    isOnline: false,
    lastSeen: new Date(Date.now() - 7200000),
    enrolledCourses: ['course-1'],
    grade: 'Grade 9',
    avatar: '',
  },
];

const mockTeacher: Teacher = {
  id: 'teacher-1',
  name: 'Ustad Fida',
  email: 'fida@teacher.edu',
  role: 'teacher',
  isOnline: true,
  subject: 'Mathematics & Computer Science',
  bio: 'Experienced educator with 15+ years of teaching excellence. Passionate about making education accessible to all.',
  totalStudents: 150,
  avatar: '',
};

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: 'teacher' | 'student') => Promise<boolean>;
  logout: () => void;
  updateOnlineStatus: (isOnline: boolean) => void;
}

interface StudentsState {
  students: Student[];
  getOnlineStudents: () => Student[];
  getOfflineStudents: () => Student[];
  updateStudentStatus: (studentId: string, isOnline: boolean) => void;
}

interface VideoState {
  activeRoom: VideoRoom | null;
  messages: Message[];
  createRoom: (name: string, type: 'one-on-one' | 'group', maxParticipants?: number) => VideoRoom;
  joinRoom: (roomId: string, userId: string) => void;
  leaveRoom: (userId: string) => void;
  endRoom: () => void;
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      login: async (email: string, password: string, role: 'teacher' | 'student') => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800));
        
        if (role === 'teacher') {
          if (email === 'fida@teacher.edu' && password === 'teacher123') {
            set({ user: mockTeacher, isAuthenticated: true });
            return true;
          }
        } else {
          const student = mockStudents.find((s) => s.email === email);
          if (student && password === 'student123') {
            set({ user: { ...student, isOnline: true }, isAuthenticated: true });
            return true;
          }
        }
        return false;
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
      updateOnlineStatus: (isOnline: boolean) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, isOnline } });
        }
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);

export const useStudentsStore = create<StudentsState>((set, get) => ({
  students: mockStudents,
  getOnlineStudents: () => get().students.filter((s) => s.isOnline),
  getOfflineStudents: () => get().students.filter((s) => !s.isOnline),
  updateStudentStatus: (studentId: string, isOnline: boolean) => {
    set((state) => ({
      students: state.students.map((s) =>
        s.id === studentId ? { ...s, isOnline, lastSeen: isOnline ? undefined : new Date() } : s
      ),
    }));
  },
}));

export const useVideoStore = create<VideoState>((set, get) => ({
  activeRoom: null,
  messages: [],
  createRoom: (name: string, type: 'one-on-one' | 'group', maxParticipants = 10) => {
    const room: VideoRoom = {
      id: `room-${Date.now()}`,
      name,
      hostId: useAuthStore.getState().user?.id || '',
      participants: [useAuthStore.getState().user?.id || ''],
      isActive: true,
      type,
      createdAt: new Date(),
      maxParticipants: type === 'one-on-one' ? 2 : maxParticipants,
    };
    set({ activeRoom: room, messages: [] });
    return room;
  },
  joinRoom: (roomId: string, userId: string) => {
    set((state) => {
      if (!state.activeRoom) return state;
      return {
        activeRoom: {
          ...state.activeRoom,
          participants: [...state.activeRoom.participants, userId],
        },
      };
    });
  },
  leaveRoom: (userId: string) => {
    set((state) => {
      if (!state.activeRoom) return state;
      const newParticipants = state.activeRoom.participants.filter((p) => p !== userId);
      if (newParticipants.length === 0) {
        return { activeRoom: null, messages: [] };
      }
      return {
        activeRoom: {
          ...state.activeRoom,
          participants: newParticipants,
        },
      };
    });
  },
  endRoom: () => {
    set({ activeRoom: null, messages: [] });
  },
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: `msg-${Date.now()}`,
      timestamp: new Date(),
    };
    set((state) => ({ messages: [...state.messages, newMessage] }));
  },
}));
