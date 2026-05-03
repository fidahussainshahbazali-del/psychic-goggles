'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore, useVideoStore } from '@/lib/store';
import {
  GraduationCap,
  Video,
  LogOut,
  BookOpen,
  Settings,
  Bell,
  Calendar,
  User,
  Play,
  Clock,
  Award,
  TrendingUp,
  Users,
} from 'lucide-react';

const upcomingClasses = [
  {
    id: 1,
    title: 'Mathematics - Calculus',
    teacher: 'Ustad Fida',
    time: '10:00 AM',
    duration: '1 hour',
    isLive: true,
  },
  {
    id: 2,
    title: 'Physics - Mechanics',
    teacher: 'Ustad Fida',
    time: '2:00 PM',
    duration: '1.5 hours',
    isLive: false,
  },
  {
    id: 3,
    title: 'Computer Science - Algorithms',
    teacher: 'Ustad Fida',
    time: '4:00 PM',
    duration: '1 hour',
    isLive: false,
  },
];

const recentCourses = [
  {
    id: 1,
    title: 'Advanced Mathematics',
    progress: 75,
    lessons: 24,
    completed: 18,
  },
  {
    id: 2,
    title: 'Introduction to Physics',
    progress: 45,
    lessons: 20,
    completed: 9,
  },
  {
    id: 3,
    title: 'Programming Fundamentals',
    progress: 90,
    lessons: 30,
    completed: 27,
  },
];

export default function StudentDashboard() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const createRoom = useVideoStore((state) => state.createRoom);
  const [activeTab, setActiveTab] = useState('classes');

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const handleJoinClass = (classTitle: string) => {
    createRoom(classTitle, 'group');
    router.push('/video-call');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 border-r border-border bg-card lg:block">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center gap-2 border-b border-border px-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold">
              <span className="text-primary">FREE</span> EDU
            </span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-3 py-4">
            <button 
              onClick={() => setActiveTab('classes')}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
                activeTab === 'classes' 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              <Video className="h-5 w-5" />
              <span className="font-medium">Live Classes</span>
            </button>
            <button 
              onClick={() => setActiveTab('courses')}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
                activeTab === 'courses' 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              <BookOpen className="h-5 w-5" />
              <span>My Courses</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <Calendar className="h-5 w-5" />
              <span>Schedule</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <Award className="h-5 w-5" />
              <span>Achievements</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <Settings className="h-5 w-5" />
              <span>Settings</span>
            </button>
          </nav>

          {/* User info */}
          <div className="border-t border-border p-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full bg-primary border-2 border-card online-indicator" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{user?.name}</p>
                <p className="text-xs text-muted-foreground">Student</p>
              </div>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={handleLogout}
                className="text-muted-foreground hover:text-destructive"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:pl-64">
        {/* Top Header */}
        <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
          <div className="flex h-16 items-center justify-between px-4 lg:px-8">
            {/* Mobile menu */}
            <div className="flex items-center gap-4 lg:hidden">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
            </div>

            <h1 className="text-xl font-semibold text-foreground hidden sm:block">
              Welcome, <span className="text-primary">{user?.name}</span>
            </h1>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-medium text-primary-foreground flex items-center justify-center">
                  2
                </span>
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-4 lg:p-8">
          {/* Stats Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Enrolled Courses</p>
                    <p className="text-3xl font-bold text-foreground">3</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Classes Today</p>
                    <p className="text-3xl font-bold text-primary neon-text">3</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Video className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Hours Learned</p>
                    <p className="text-3xl font-bold text-foreground">42</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Progress</p>
                    <p className="text-3xl font-bold text-foreground">70%</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Live Classes Section */}
          <Card className="border-border bg-card mb-8">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse online-indicator" />
                {"Today's Classes"}
              </CardTitle>
              <CardDescription>Join live sessions with your teachers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingClasses.map((classItem) => (
                  <div
                    key={classItem.id}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border p-4 transition-colors ${
                      classItem.isLive 
                        ? 'border-primary/50 bg-primary/5 neon-border' 
                        : 'border-border bg-secondary/50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                        classItem.isLive ? 'bg-primary' : 'bg-secondary'
                      }`}>
                        {classItem.isLive ? (
                          <Play className="h-5 w-5 text-primary-foreground" />
                        ) : (
                          <Video className={`h-5 w-5 ${classItem.isLive ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground">{classItem.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {classItem.teacher} • {classItem.time} • {classItem.duration}
                        </p>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleJoinClass(classItem.title)}
                      className={classItem.isLive 
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90 neon-glow' 
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                      }
                      disabled={!classItem.isLive}
                    >
                      {classItem.isLive ? (
                        <>
                          <Play className="mr-2 h-4 w-4" />
                          Join Now
                        </>
                      ) : (
                        <>
                          <Clock className="mr-2 h-4 w-4" />
                          Upcoming
                        </>
                      )}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Course Progress */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-foreground">Course Progress</CardTitle>
              <CardDescription>Track your learning journey</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {recentCourses.map((course) => (
                  <div key={course.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-foreground">{course.title}</h3>
                      <span className="text-sm text-muted-foreground">
                        {course.completed}/{course.lessons} lessons
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                    <p className="text-sm text-primary">{course.progress}% Complete</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
