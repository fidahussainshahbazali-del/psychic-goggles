'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Video,
  Users,
  BookOpen,
  Award,
  Play,
  ArrowRight,
  GraduationCap,
  Globe,
  Zap,
  Shield,
} from 'lucide-react';

const features = [
  {
    icon: Video,
    title: 'HD Video Calls',
    description: 'Crystal clear video streaming with low latency for seamless learning experiences.',
  },
  {
    icon: Users,
    title: 'Group Classes',
    description: 'Host interactive group sessions with up to 50 students simultaneously.',
  },
  {
    icon: BookOpen,
    title: 'Course Management',
    description: 'Organize and manage courses with comprehensive tools for educators.',
  },
  {
    icon: Award,
    title: 'Progress Tracking',
    description: 'Monitor student progress and achievements in real-time.',
  },
];

const stats = [
  { value: '10K+', label: 'Active Students' },
  { value: '500+', label: 'Live Classes' },
  { value: '50+', label: 'Expert Teachers' },
  { value: '99.9%', label: 'Uptime' },
];

export default function LandingPage() {
  const [isHovered, setIsHovered] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">
                <span className="text-primary neon-text">FREE</span>
                <span className="text-foreground"> EDUCATION HUB</span>
              </span>
            </div>

            <nav className="hidden items-center gap-8 md:flex">
              <Link href="#features" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Features
              </Link>
              <Link href="#about" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                About
              </Link>
              <Link href="#contact" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Contact
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                  Login
                </Button>
              </Link>
              <Link href="/login">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 neon-glow">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32">
        {/* Background effects */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm text-primary">Live Learning Platform</span>
            </div>

            <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
              <span className="block">Transform Education</span>
              <span className="block text-primary neon-text">With Live Streaming</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Connect with expert teachers through high-quality video calls.
              Learn anytime, anywhere with our cutting-edge educational platform.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/login">
                <Button
                  size="lg"
                  className="group h-14 gap-2 bg-primary px-8 text-lg text-primary-foreground hover:bg-primary/90 neon-glow"
                >
                  <Play className="h-5 w-5" />
                  Start Learning
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/login?role=teacher">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 gap-2 border-primary/50 px-8 text-lg hover:bg-primary/10"
                >
                  <GraduationCap className="h-5 w-5" />
                  Teacher Portal
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Image/Preview */}
          <div className="relative mt-16 md:mt-24">
            <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
              <div className="aspect-video bg-gradient-to-br from-card to-secondary p-8">
                <div className="flex h-full flex-col items-center justify-center gap-6">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="h-24 w-24 rounded-full bg-primary/20 md:h-32 md:w-32" />
                      <div className="absolute -right-1 -bottom-1 h-6 w-6 rounded-full bg-primary online-indicator" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-xl font-bold text-foreground md:text-2xl">Ustad Fida</h3>
                      <p className="text-muted-foreground">Mathematics & Computer Science</p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {[1, 2, 3, 4].map((i) => (
                            <div
                              key={i}
                              className="h-6 w-6 rounded-full border-2 border-card bg-muted"
                            />
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">+146 students</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary neon-glow">
                      <Video className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <span className="text-lg font-medium text-muted-foreground">Live Class in Session</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating cards */}
            <div className="absolute -left-4 top-1/4 hidden rounded-xl border border-border bg-card p-4 shadow-xl md:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">32 Students</p>
                  <p className="text-xs text-muted-foreground">Currently Online</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-4 bottom-1/4 hidden rounded-xl border border-border bg-card p-4 shadow-xl md:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                  <Globe className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">HD Quality</p>
                  <p className="text-xs text-muted-foreground">Low Latency Stream</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-card/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl font-bold text-primary neon-text md:text-4xl">{stat.value}</p>
                <p className="mt-2 text-sm text-muted-foreground md:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
              Everything You Need to <span className="text-primary neon-text">Learn & Teach</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Our platform provides all the tools necessary for effective online education,
              from video streaming to student management.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card
                key={index}
                className={`group cursor-pointer border-border bg-card transition-all duration-300 hover:border-primary/50 ${
                  isHovered === index ? 'neon-border' : ''
                }`}
                onMouseEnter={() => setIsHovered(index)}
                onMouseLeave={() => setIsHovered(null)}
              >
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-transparent p-8 md:p-16">
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
            </div>

            <div className="mx-auto max-w-2xl text-center">
              <Shield className="mx-auto h-12 w-12 text-primary" />
              <h2 className="mt-6 text-3xl font-bold text-foreground md:text-4xl">
                Free Education for Everyone
              </h2>
              <p className="mt-4 text-muted-foreground">
                Join thousands of students learning from expert teachers.
                No barriers, no fees - just quality education.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/login">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 neon-glow">
                    Join as Student
                  </Button>
                </Link>
                <Link href="/login?role=teacher">
                  <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10">
                    Become a Teacher
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <GraduationCap className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">
                <span className="text-primary">FREE</span> EDUCATION HUB
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Free Education Hub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
