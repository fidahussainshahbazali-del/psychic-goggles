'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useAuthStore, useStudentsStore, useVideoStore } from '@/lib/store';
import {
  GraduationCap,
  Video,
  Users,
  Phone,
  LogOut,
  Search,
  Clock,
  BookOpen,
  Settings,
  Bell,
  Calendar,
  Plus,
  User,
} from 'lucide-react';

export default function TeacherDashboard() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const students = useStudentsStore((state) => state.students);
  const getOnlineStudents = useStudentsStore((state) => state.getOnlineStudents);
  const getOfflineStudents = useStudentsStore((state) => state.getOfflineStudents);
  const createRoom = useVideoStore((state) => state.createRoom);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [roomName, setRoomName] = useState('');
  const [roomType, setRoomType] = useState<'one-on-one' | 'group'>('group');
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  const onlineStudents = getOnlineStudents();
  const offlineStudents = getOfflineStudents();

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const handleStartCall = (studentId?: string, type: 'one-on-one' | 'group' = 'one-on-one') => {
    const name = type === 'one-on-one' 
      ? `Call with ${students.find(s => s.id === studentId)?.name || 'Student'}`
      : roomName || 'Group Class';
    createRoom(name, type);
    router.push('/video-call');
  };

  const handleCreateGroupClass = () => {
    if (roomName.trim()) {
      createRoom(roomName, 'group');
      setShowCreateRoom(false);
      setRoomName('');
      router.push('/video-call');
    }
  };

  const formatLastSeen = (date?: Date) => {
    if (!date) return '';
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return 'Yesterday';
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
            <button className="flex w-full items-center gap-3 rounded-lg bg-primary/10 px-3 py-2.5 text-primary">
              <Users className="h-5 w-5" />
              <span className="font-medium">Students</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <BookOpen className="h-5 w-5" />
              <span>Courses</span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
              <Calendar className="h-5 w-5" />
              <span>Schedule</span>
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
                <p className="text-xs text-muted-foreground">Teacher</p>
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
            {/* Mobile menu button */}
            <div className="flex items-center gap-4 lg:hidden">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold text-foreground hidden sm:block">
                Welcome back, <span className="text-primary">{user?.name}</span>
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-medium text-primary-foreground flex items-center justify-center">
                  3
                </span>
              </Button>

              <Dialog open={showCreateRoom} onOpenChange={setShowCreateRoom}>
                <DialogTrigger asChild>
                  <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 neon-glow">
                    <Video className="h-4 w-4" />
                    <span className="hidden sm:inline">Start Class</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-card border-border">
                  <DialogHeader>
                    <DialogTitle className="text-foreground">Create Video Session</DialogTitle>
                    <DialogDescription>Start a new live class or video call session</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label>Session Name</Label>
                      <Input
                        placeholder="e.g., Mathematics Class - Chapter 5"
                        value={roomName}
                        onChange={(e) => setRoomName(e.target.value)}
                        className="bg-secondary border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Session Type</Label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => setRoomType('group')}
                          className={`p-4 rounded-lg border-2 transition-all text-center ${
                            roomType === 'group'
                              ? 'border-primary bg-primary/10'
                              : 'border-border hover:border-primary/50'
                          }`}
                        >
                          <Users className={`h-6 w-6 mx-auto mb-2 ${roomType === 'group' ? 'text-primary' : 'text-muted-foreground'}`} />
                          <span className={`text-sm font-medium ${roomType === 'group' ? 'text-primary' : 'text-muted-foreground'}`}>
                            Group Class
                          </span>
                        </button>
                        <button
                          onClick={() => setRoomType('one-on-one')}
                          className={`p-4 rounded-lg border-2 transition-all text-center ${
                            roomType === 'one-on-one'
                              ? 'border-primary bg-primary/10'
                              : 'border-border hover:border-primary/50'
                          }`}
                        >
                          <User className={`h-6 w-6 mx-auto mb-2 ${roomType === 'one-on-one' ? 'text-primary' : 'text-muted-foreground'}`} />
                          <span className={`text-sm font-medium ${roomType === 'one-on-one' ? 'text-primary' : 'text-muted-foreground'}`}>
                            One-on-One
                          </span>
                        </button>
                      </div>
                    </div>
                    <Button 
                      onClick={handleCreateGroupClass}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      disabled={!roomName.trim()}
                    >
                      <Video className="mr-2 h-4 w-4" />
                      Start Session
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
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
                    <p className="text-sm text-muted-foreground">Total Students</p>
                    <p className="text-3xl font-bold text-foreground">{students.length}</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Online Now</p>
                    <p className="text-3xl font-bold text-primary neon-text">{onlineStudents.length}</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <div className="h-3 w-3 rounded-full bg-primary online-indicator animate-pulse" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Classes Today</p>
                    <p className="text-3xl font-bold text-foreground">3</p>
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
                    <p className="text-sm text-muted-foreground">Hours Taught</p>
                    <p className="text-3xl font-bold text-foreground">24</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Students Section */}
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-foreground">Students</CardTitle>
                <CardDescription>Manage and connect with your students</CardDescription>
              </div>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search students..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-secondary border-border"
                />
              </div>
            </CardHeader>
            <CardContent>
              {/* Online Students */}
              <div className="mb-6">
                <h3 className="flex items-center gap-2 text-sm font-medium text-foreground mb-4">
                  <div className="h-2 w-2 rounded-full bg-primary online-indicator" />
                  Online ({onlineStudents.length})
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredStudents
                    .filter((s) => s.isOnline)
                    .map((student) => (
                      <div
                        key={student.id}
                        className="flex items-center justify-between rounded-xl border border-border bg-secondary/50 p-4 hover:border-primary/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                              <User className="h-5 w-5 text-primary" />
                            </div>
                            <div className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full bg-primary border-2 border-secondary online-indicator" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">{student.name}</p>
                            <p className="text-xs text-muted-foreground">{student.grade}</p>
                          </div>
                        </div>
                        <Button
                          size="icon"
                          onClick={() => handleStartCall(student.id)}
                          className="h-9 w-9 bg-primary text-primary-foreground hover:bg-primary/90"
                        >
                          <Phone className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                </div>
              </div>

              {/* Offline Students */}
              <div>
                <h3 className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-4">
                  <div className="h-2 w-2 rounded-full bg-muted-foreground" />
                  Offline ({offlineStudents.length})
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredStudents
                    .filter((s) => !s.isOnline)
                    .map((student) => (
                      <div
                        key={student.id}
                        className="flex items-center justify-between rounded-xl border border-border bg-secondary/30 p-4 opacity-60"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                            <User className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">{student.name}</p>
                            <p className="text-xs text-muted-foreground">
                              Last seen {formatLastSeen(student.lastSeen)}
                            </p>
                          </div>
                        </div>
                        <Button
                          size="icon"
                          variant="outline"
                          disabled
                          className="h-9 w-9 border-border"
                        >
                          <Phone className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
