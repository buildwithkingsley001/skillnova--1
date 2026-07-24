import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { ChartBar, Users, BookOpen, TrendingUp, TrendingDown, UserCheck, UserPlus, DollarSign, Award, Zap, Clock, Globe, Layers, Settings, FileText, Activity, Eye } from 'lucide-react';
import { courses, mentors, jobs, stats } from '@/constants/mockData';

const adminStats = [
  { label: 'Total Users', value: '24,500', change: '+12%', icon: Users, trend: 'up', color: 'from-blue-500 to-cyan-500' },
  { label: 'Active Learners', value: '8,230', change: '+8%', icon: Activity, trend: 'up', color: 'from-emerald-500 to-teal-500' },
  { label: 'Course Enrollments', value: '18,540', change: '+15%', icon: BookOpen, trend: 'up', color: 'from-violet-500 to-purple-500' },
  { label: 'Job Placements', value: '1,240', change: '+23%', icon: TrendingUp, trend: 'up', color: 'from-amber-500 to-orange-500' },
  { label: 'Revenue (NGN)', value: '₦12.4M', change: '+18%', icon: DollarSign, trend: 'up', color: 'from-emerald-500 to-emerald-600' },
  { label: 'Completion Rate', value: '72%', change: '+5%', icon: Award, trend: 'up', color: 'from-blue-500 to-indigo-500' },
];

const recentActivity = [
  { id: 'a1', user: 'Amina Suleiman', action: 'completed', target: 'Solar Panel Installation', time: '2 min ago', type: 'course' },
  { id: 'a2', user: 'Emeka Okafor', action: 'enrolled in', target: 'Full-Stack Web Development', time: '15 min ago', type: 'enrollment' },
  { id: 'a3', user: 'Blessing Peter', action: 'earned badge', target: 'Quick Learner', time: '1 hour ago', type: 'badge' },
  { id: 'a4', user: 'Kunle Adeyemi', action: 'applied for', target: 'Junior UI/UX Designer', time: '2 hours ago', type: 'job' },
  { id: 'a5', user: 'Ngozi Eze', action: 'booked session with', target: 'Temi Balogun', time: '3 hours ago', type: 'mentor' },
  { id: 'a6', user: 'Fatima Usman', action: 'completed', target: 'Digital Marketing Course', time: '5 hours ago', type: 'course' },
];

export default function AdminDashboard() {
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Settings className="h-4 w-4" />
            <span>Admin Panel</span>
          </div>
          <h1 className="text-3xl font-bold">Dashboard Overview</h1>
          <p className="text-muted-foreground">Monitor platform performance, users, and content.</p>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <Clock className="h-3 w-3" />
            Live
          </Badge>
          <Badge className="bg-emerald-500 text-white">v2.0</Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {adminStats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <span className={`flex items-center gap-0.5 text-xs font-medium ${
                      stat.trend === 'up' ? 'text-emerald-500' : 'text-red-500'
                    }`}>
                      {stat.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold mt-3">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">
            <BarChart3 className="h-4 w-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="h-4 w-4 mr-2" />
            Users
          </TabsTrigger>
          <TabsTrigger value="courses">
            <BookOpen className="h-4 w-4 mr-2" />
            Courses
          </TabsTrigger>
          <TabsTrigger value="content">
            <FileText className="h-4 w-4 mr-2" />
            Content
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Activity className="h-4 w-4 text-emerald-500" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 p-0">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-center gap-3 px-6 py-2.5 border-b last:border-0 hover:bg-accent/50 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-white text-xs font-bold">
                      {activity.user.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">
                        <span className="font-medium">{activity.user}</span>{' '}
                        <span className="text-muted-foreground">{activity.action}</span>{' '}
                        <span className="font-medium">{activity.target}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Platform Analytics */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-blue-500" />
                  Platform Analytics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <p className="text-2xl font-bold text-emerald-500">87%</p>
                    <p className="text-xs text-muted-foreground">Course Satisfaction</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <p className="text-2xl font-bold text-blue-500">4.8★</p>
                    <p className="text-xs text-muted-foreground">Avg Rating</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <p className="text-2xl font-bold text-violet-500">45min</p>
                    <p className="text-xs text-muted-foreground">Avg Session Time</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <p className="text-2xl font-bold text-amber-500">92%</p>
                    <p className="text-xs text-muted-foreground">Retention Rate</p>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h4 className="text-sm font-medium">Top Performing Courses</h4>
                  {courses.slice(0, 4).map(c => (
                    <div key={c.id} className="flex items-center justify-between text-sm">
                      <span className="truncate flex-1">{c.title}</span>
                      <div className="flex items-center gap-2 ml-2">
                        <span className="text-xs text-muted-foreground">{c.enrolledCount.toLocaleString()} enrolled</span>
                        <Badge variant="secondary" className="text-[10px]">{c.rating}★</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <div className="flex items-center gap-4">
            <Input placeholder="Search users..." className="max-w-sm" />
            <Button variant="outline" size="sm">
              <UserPlus className="h-4 w-4 mr-2" />
              Add User
            </Button>
          </div>
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {[
                  { name: 'Amina Suleiman', email: 'amina@example.com', courses: 4, xp: 13890, joined: 'Jan 2025' },
                  { name: 'Emeka Okafor', email: 'emeka@example.com', courses: 6, xp: 12750, joined: 'Dec 2024' },
                  { name: 'Blessing Peter', email: 'blessing@example.com', courses: 3, xp: 11200, joined: 'Jan 2025' },
                  { name: 'Kunle Adeyemi', email: 'kunle@example.com', courses: 5, xp: 10890, joined: 'Nov 2024' },
                  { name: 'Ngozi Eze', email: 'ngozi@example.com', courses: 2, xp: 9200, joined: 'Feb 2025' },
                ].map((user, i) => (
                  <div key={i} className="flex items-center gap-4 px-6 py-3 hover:bg-accent/50 transition-colors">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-white text-xs font-bold">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    <div className="text-right text-sm">
                      <p className="font-medium">{user.xp.toLocaleString()} XP</p>
                      <p className="text-xs text-muted-foreground">{user.courses} courses</p>
                    </div>
                    <Badge variant="outline" className="text-[10px]">{user.joined}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="space-y-4">
          <div className="flex items-center gap-4">
            <Input placeholder="Search courses..." className="max-w-sm" />
            <Button variant="default" className="bg-emerald-600 hover:bg-emerald-700">
              <BookOpen className="h-4 w-4 mr-2" />
              Add Course
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courses.map(c => (
              <Card key={c.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-sm">{c.title}</CardTitle>
                    <Badge variant="outline" className="text-[10px]">{c.category}</Badge>
                  </div>
                  <CardDescription className="text-xs">{c.instructor}</CardDescription>
                </CardHeader>
                <CardContent className="pb-2">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{c.lessons.length} lessons</span>
                    <span>{c.duration}</span>
                    <span>{c.enrolledCount.toLocaleString()} enrolled</span>
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <FileText className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Content Management</CardTitle>
              <CardDescription>Manage platform content, translations, and announcements.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-lg border p-4 text-center hover:bg-accent/50 transition-colors cursor-pointer">
                  <Globe className="h-8 w-8 mx-auto text-blue-500 mb-2" />
                  <h4 className="text-sm font-medium">Translations</h4>
                  <p className="text-xs text-muted-foreground">Hausa, Yoruba, Igbo</p>
                </div>
                <div className="rounded-lg border p-4 text-center hover:bg-accent/50 transition-colors cursor-pointer">
                  <Layers className="h-8 w-8 mx-auto text-emerald-500 mb-2" />
                  <h4 className="text-sm font-medium">Categories</h4>
                  <p className="text-xs text-muted-foreground">Vocational & Digital</p>
                </div>
                <div className="rounded-lg border p-4 text-center hover:bg-accent/50 transition-colors cursor-pointer">
                  <FileText className="h-8 w-8 mx-auto text-amber-500 mb-2" />
                  <h4 className="text-sm font-medium">Announcements</h4>
                  <p className="text-xs text-muted-foreground">Platform news & updates</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium">Platform Announcements</h4>
                  <p className="text-xs text-muted-foreground">No active announcements</p>
                </div>
                <Button size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  Create Post
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}