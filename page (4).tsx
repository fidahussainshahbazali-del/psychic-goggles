'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { useAuthStore, useVideoStore } from '@/lib/store';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  MessageSquare,
  Users,
  Settings,
  Maximize,
  Share2,
  MoreVertical,
  Send,
  X,
  Monitor,
  Hand,
  Smile,
  User,
  GraduationCap,
} from 'lucide-react';

export default function VideoCallPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const { activeRoom, messages, endRoom, addMessage } = useVideoStore();
  
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isParticipantsOpen, setIsParticipantsOpen] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Simulate other participants
  const participants = [
    { id: '1', name: 'Ustad Fida', role: 'teacher', isOnline: true },
    { id: '2', name: 'Ahmed Khan', role: 'student', isOnline: true },
    { id: '3', name: 'Fatima Ali', role: 'student', isOnline: true },
    { id: '4', name: 'Muhammad Hassan', role: 'student', isOnline: true },
  ];

  useEffect(() => {
    // Redirect if no active room
    if (!activeRoom) {
      router.push('/');
      return;
    }

    // Initialize local video stream
    const initializeMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.log('[v0] Media access error:', error);
      }
    };

    initializeMedia();

    // Call duration timer
    const timer = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
      // Cleanup media stream
      if (localVideoRef.current?.srcObject) {
        const stream = localVideoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [activeRoom, router]);

  useEffect(() => {
    // Auto-scroll chat
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    endRoom();
    if (user?.role === 'teacher') {
      router.push('/dashboard/teacher');
    } else {
      router.push('/dashboard/student');
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageInput.trim() && user && activeRoom) {
      addMessage({
        senderId: user.id,
        senderName: user.name,
        content: messageInput.trim(),
        roomId: activeRoom.id,
      });
      setMessageInput('');
    }
  };

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn);
    if (localVideoRef.current?.srcObject) {
      const stream = localVideoRef.current.srcObject as MediaStream;
      stream.getVideoTracks().forEach((track) => {
        track.enabled = !isVideoOn;
      });
    }
  };

  const toggleAudio = () => {
    setIsAudioOn(!isAudioOn);
    if (localVideoRef.current?.srcObject) {
      const stream = localVideoRef.current.srcObject as MediaStream;
      stream.getAudioTracks().forEach((track) => {
        track.enabled = !isAudioOn;
      });
    }
  };

  if (!activeRoom) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <GraduationCap className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-medium text-foreground">{activeRoom.name}</h1>
            <p className="text-xs text-muted-foreground">
              {activeRoom.type === 'group' ? 'Group Class' : 'One-on-One'} • {participants.length} participants
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span>{formatDuration(callDuration)}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Video Grid */}
        <div className="flex-1 p-4 flex flex-col">
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
            {/* Main/Teacher Video */}
            <div className="relative rounded-2xl overflow-hidden bg-secondary aspect-video md:col-span-2 lg:col-span-1 lg:row-span-2">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="h-24 w-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <User className="h-12 w-12 text-primary" />
                  </div>
                  <p className="text-lg font-medium text-foreground">Ustad Fida</p>
                  <p className="text-sm text-muted-foreground">Teacher</p>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur">
                <Mic className="h-4 w-4 text-primary" />
                <span className="text-sm text-foreground">Ustad Fida</span>
              </div>
              {user?.role === 'teacher' && (
                <div className="absolute top-4 right-4 px-2 py-1 rounded bg-primary text-primary-foreground text-xs font-medium">
                  HOST
                </div>
              )}
            </div>

            {/* Local Video */}
            <div className="relative rounded-2xl overflow-hidden bg-secondary aspect-video">
              {isVideoOn ? (
                <video
                  ref={localVideoRef}
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-2">
                      <User className="h-8 w-8 text-primary" />
                    </div>
                    <p className="text-sm font-medium text-foreground">{user?.name}</p>
                  </div>
                </div>
              )}
              <div className="absolute bottom-3 left-3 flex items-center gap-2 px-2 py-1 rounded-full bg-background/80 backdrop-blur text-sm">
                {isAudioOn ? (
                  <Mic className="h-3.5 w-3.5 text-primary" />
                ) : (
                  <MicOff className="h-3.5 w-3.5 text-destructive" />
                )}
                <span className="text-foreground">{user?.name} (You)</span>
              </div>
            </div>

            {/* Other Participants */}
            {participants.slice(1, 3).map((participant) => (
              <div key={participant.id} className="relative rounded-2xl overflow-hidden bg-secondary aspect-video">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="h-14 w-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-2">
                      <User className="h-7 w-7 text-primary" />
                    </div>
                    <p className="text-sm font-medium text-foreground">{participant.name}</p>
                  </div>
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-2 px-2 py-1 rounded-full bg-background/80 backdrop-blur text-sm">
                  <Mic className="h-3.5 w-3.5 text-primary" />
                  <span className="text-foreground">{participant.name}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={toggleAudio}
              className={`h-12 w-12 rounded-full ${
                !isAudioOn ? 'bg-destructive/10 border-destructive text-destructive' : 'border-border'
              }`}
            >
              {isAudioOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={toggleVideo}
              className={`h-12 w-12 rounded-full ${
                !isVideoOn ? 'bg-destructive/10 border-destructive text-destructive' : 'border-border'
              }`}
            >
              {isVideoOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsScreenSharing(!isScreenSharing)}
              className={`h-12 w-12 rounded-full ${
                isScreenSharing ? 'bg-primary/10 border-primary text-primary' : 'border-border'
              }`}
            >
              <Monitor className="h-5 w-5" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsHandRaised(!isHandRaised)}
              className={`h-12 w-12 rounded-full ${
                isHandRaised ? 'bg-primary/10 border-primary text-primary' : 'border-border'
              }`}
            >
              <Hand className="h-5 w-5" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={() => {
                setIsChatOpen(!isChatOpen);
                setIsParticipantsOpen(false);
              }}
              className={`h-12 w-12 rounded-full ${
                isChatOpen ? 'bg-primary/10 border-primary text-primary' : 'border-border'
              }`}
            >
              <MessageSquare className="h-5 w-5" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={() => {
                setIsParticipantsOpen(!isParticipantsOpen);
                setIsChatOpen(false);
              }}
              className={`h-12 w-12 rounded-full ${
                isParticipantsOpen ? 'bg-primary/10 border-primary text-primary' : 'border-border'
              }`}
            >
              <Users className="h-5 w-5" />
            </Button>

            <Button
              onClick={handleEndCall}
              className="h-12 px-6 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              <PhoneOff className="h-5 w-5 mr-2" />
              End Call
            </Button>
          </div>
        </div>

        {/* Side Panel - Chat */}
        {isChatOpen && (
          <div className="w-80 border-l border-border bg-card flex flex-col">
            <div className="h-14 border-b border-border flex items-center justify-between px-4">
              <h2 className="font-medium text-foreground">Chat</h2>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setIsChatOpen(false)}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No messages yet</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={`flex flex-col ${msg.senderId === user?.id ? 'items-end' : 'items-start'}`}
                  >
                    <span className="text-xs text-muted-foreground mb-1">{msg.senderName}</span>
                    <div className={`max-w-[80%] rounded-xl px-3 py-2 ${
                      msg.senderId === user?.id 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-secondary text-foreground'
                    }`}>
                      <p className="text-sm">{msg.content}</p>
                    </div>
                  </div>
                ))
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Input
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Type a message..."
                  className="bg-secondary border-border"
                />
                <Button type="submit" size="icon" className="bg-primary text-primary-foreground">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Side Panel - Participants */}
        {isParticipantsOpen && (
          <div className="w-80 border-l border-border bg-card flex flex-col">
            <div className="h-14 border-b border-border flex items-center justify-between px-4">
              <h2 className="font-medium text-foreground">Participants ({participants.length})</h2>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setIsParticipantsOpen(false)}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {participants.map((participant) => (
                <div 
                  key={participant.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-secondary/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full bg-primary border-2 border-secondary online-indicator" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{participant.name}</p>
                      <p className="text-xs text-muted-foreground capitalize">{participant.role}</p>
                    </div>
                  </div>
                  {participant.role === 'teacher' && (
                    <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary">Host</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
