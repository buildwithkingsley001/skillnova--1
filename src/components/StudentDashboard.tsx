import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import {
  BookOpen, Trophy, Award, Medal, Clock, Calendar, ChartBar, GraduationCap,
  Settings, User, Sparkles, ChevronRight, LoaderCircle, CircleCheck, Zap, Star
} from 'lucide-react';
import { Course } from '@/types';

interface StudentDashboardProps {
  onStartCourse: (course: Course) => void;
}

export default function StudentDashboard({ onStartCourse }: StudentDashboardProps) {
  const { state, dispatch } = useApp();
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);
  const [certificates, setCertificates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState<'courses' | 'certificates' | 'stats'>('courses');

  useEffect(() => {
    loadStudentData();
  }, [state.authUser]);

  const loadStudentData = async () => {
    if (!state.authUser) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      // Load enrollments
      const { data: enrollData, error: enrollError } = await supabase
        .from('enrollments')
        .select('*')
        .eq('user_id', state.authUser.id);
      if (enrollError) throw enrollError;
      setEnrolledCourses(enrollData || []);

      // Load certificates
      const { data: certData, error: certError } = await supabase
        .from('certificates')
        .select('*')
        .eq('user_id', state.authUser.id)
        .order('issued_at', { ascending: false });
      if (certError) throw certError;
      setCertificates(certData || []);

      // Load learning progress
      const { data: progressData, error: progressError } = await supabase
        .from('learning_progress')
        .select('*')
        .eq('user_id', state.authUser.id);
      if (progressError) throw progressError;
      if (progressData) {
        const completedLessons = progressData.filter(p => p.completed).map(p => p.lesson_id);
        dispatch({ type: 'SET_COMPLETED_LESSONS', payload: completedLessons });
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to load student data');
    } finally {
      setLoading(false);
    }
  };

  const { courses } = require('@/constants/mockData');
  const enrolled = courses.filter((c: Course) => state.enrolledCourses.includes(c.id));
  const completed = courses.filter((c: Course) => state.completedCourses.includes(c.id));

  const stats = {
    totalEnrolled: state.enrolledCourses.length,
    completedCourses: state.completedCourses.length,
    completedLessons: state.completedLessons.length,
    xp: state.authUser?.xp_points || state.gamification.xp,
    level: state.gamification.level,
    streak: state.authUser?.streak_days || state.gamification.streak,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <LoaderCircle className="h-8 w-8 animate-spin text-emerald-500" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
          <GraduationCap className="h-4 w-4 text-emerald-500" />
          <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">My Learning Dashboard</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold">
          {state.authUser ? `Welcome, ${state.authUser.full_name || 'Learner'}` : 'My Learning Journey'}
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Track your progress, continue learning, and celebrate your achievements.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Enrolled', value: stats.totalEnrolled, icon: BookOpen, color: 'from-blue-500 to-blue-600' },
          { label: 'Completed', value: stats.completedCourses, icon: CircleCheck, color: 'from-emerald-500 to-emerald-600' },
          { label: 'XP Earned', value: stats.xp, icon: Zap, color: 'from-amber-500 to-amber-600' },
          { label: 'Level', value: stats.level, icon: Trophy, color: 'from-purple-500 to-purple-600' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border bg-card p-4 flex items-center gap-4"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <Icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Streak Card */}
      {stats.streak > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border bg-gradient-to-r from-amber-500/5 to-orange-500/5 p-6 flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-semibold">{stats.streak}-day Learning Streak!</p>
            <p className="text-sm text-muted-foreground">Keep it going — you're on fire!</p>
          </div>
          <div className="text-3xl">🔥</div>
        </motion.div>
      )}

      {/* Section Tabs */}
      <div className="flex gap-2 border-b pb-2">
        {[
          { id: 'courses', label: 'My Courses', icon: BookOpen },
          { id: 'certificates', label: 'Certificates', icon: Award },
          { id: 'stats', label: 'Achievements', icon: Trophy },
        ].map(section => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeSection === section.id
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`}
            >
              <Icon className="h-4 w-4" />
              {section.label}
            </button>
          );
        })}
      </div>

      {/* Courses Section */}
      {activeSection === 'courses' && (
        <div className="space-y-4">
          {enrolled.length === 0 && completed.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
              <h2 className="text-xl font-semibold mb-2">No courses yet</h2>
              <p className="text-muted-foreground mb-6">Start your learning journey by enrolling in a course.</p>
              <Button
                onClick={() => window.dispatchEvent(new CustomEvent('tab-change', { detail: 'discover' }))}
                className="bg-emerald-600 hover:bg-emerald-700"
              >
                <GraduationCap className="h-4 w-4 mr-2" />
                Browse Courses
              </Button>
            </div>
          ) : (
            <>
              {enrolled.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-emerald-500" />
                    In Progress ({enrolled.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {enrolled.map(c => {
                      const progress = Math.round((c.lessons.filter((l: any) => state.completedLessons.includes(l.id)).length / c.lessons.length) * 100);
                      return (
                        <motion.div
                          key={c.id}
                          whileHover={{ y: -4 }}
                          onClick={() => onStartCourse(c)}
                          className="rounded-xl border bg-card hover:shadow-lg transition-all cursor-pointer overflow-hidden"
                        >
                          <div className="h-32 bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center relative">
                            <GraduationCap className="h-12 w-12 text-white/30" />
                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
                              <div className="h-full bg-white/80 transition-all" style={{ width: `${progress}%` }} />
                            </div>
                          </div>
                          <div className="p-4">
                            <h3 className="font-medium text-sm mb-1">{c.title}</h3>
                            <p className="text-xs text-muted-foreground mb-2">{c.instructor}</p>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-emerald-600 dark:text-emerald-400 font-medium">{progress}% complete</span>
                              <span className="text-muted-foreground">{c.lessons.filter((l: any) => state.completedLessons.includes(l.id)).length}/{c.lessons.length} lessons</span>
                            </div>
                            <div className="mt-3 w-full bg-muted rounded-full h-1.5">
                              <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              )}

              {completed.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold flex items-center gap-2">
                    <CircleCheck className="h-4 w-4 text-emerald-500" />
                    Completed ({completed.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {completed.map(c => (
                      <div key={c.id} className="rounded-xl border bg-card/50 p-4 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                          <Trophy className="h-6 w-6 text-emerald-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-sm truncate">{c.title}</h3>
                          <p className="text-xs text-muted-foreground">{c.duration}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Certificates Section */}
      {activeSection === 'certificates' && (
        <div className="space-y-4">
          {certificates.length === 0 ? (
            <div className="text-center py-16">
              <Award className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
              <h2 className="text-xl font-semibold mb-2">No certificates yet</h2>
              <p className="text-muted-foreground">Complete a course to earn your certificate.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certificates.map(cert => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border bg-gradient-to-br from-amber-500/5 to-emerald-500/5 p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-emerald-600 flex items-center justify-center">
                      <Medal className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{cert.title}</h3>
                      <p className="text-sm text-muted-foreground">Issued {new Date(cert.issued_at).toLocaleDateString()}</p>
                      <p className="text-xs text-muted-foreground mt-1">Code: {cert.certificate_code}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Achievements Section */}
      {activeSection === 'stats' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border bg-card p-6">
              <h3 className="font-semibold flex items-center gap-2 mb-4">
                <Star className="h-4 w-4 text-amber-500" />
                Badges
              </h3>
              <div className="grid grid-cols-5 gap-3">
                {state.gamification.badges.map(badge => (
                  <div
                    key={badge.id}
                    className={`flex flex-col items-center gap-1 p-2 rounded-lg text-center ${
                      badge.unlocked ? 'opacity-100' : 'opacity-30'
                    }`}
                    title={badge.description}
                  >
                    <span className="text-2xl">{badge.icon}</span>
                    <span className="text-[10px] text-muted-foreground truncate w-full">{badge.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border bg-card p-6">
              <h3 className="font-semibold flex items-center gap-2 mb-4">
                <ChartBar className="h-4 w-4 text-emerald-500" />
                Learning Stats
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Level', value: stats.level, max: 50 },
                  { label: 'XP Progress', value: stats.xp % 500, max: 500 },
                  { label: 'Courses Completed', value: stats.completedCourses, max: Math.max(stats.completedCourses, 10) },
                ].map(s => (
                  <div key={s.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">{s.label}</span>
                      <span className="font-medium">{s.value}/{s.max}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all"
                        style={{ width: `${Math.min((s.value / s.max) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}