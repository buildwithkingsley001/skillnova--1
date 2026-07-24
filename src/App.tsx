import { useState, useCallback } from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import { Toaster } from 'sonner';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import AICareerHub from '@/components/AICareerHub';
import CourseCatalog from '@/components/CourseCatalog';
import LessonViewer from '@/components/LessonViewer';
import CommunityJobsHub from '@/components/CommunityJobsHub';
import GamificationLeaderboard from '@/components/GamificationLeaderboard';
import AdminDashboard from '@/components/AdminDashboard';
import StudentDashboard from '@/components/StudentDashboard';
import AuthModal from '@/components/AuthModal';
import { Sparkles, BookOpen, GraduationCap, Trophy, Briefcase, Settings } from 'lucide-react';
import { Course } from '@/types';

type Tab = 'discover' | 'ai-hub' | 'classroom' | 'opportunities' | 'leaderboard' | 'admin';

function DashboardContent() {
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState<Tab>('discover');
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const handleTabChange = useCallback((tab: string) => {
    setActiveTab(tab as Tab);
    setActiveCourse(null);
  }, []);

  const handleStartCourse = useCallback((course: Course) => {
    setActiveCourse(course);
  }, []);

  const handleOpenAuth = useCallback(() => {
    setAuthModalOpen(true);
  }, []);

  const handleCloseAuth = useCallback(() => {
    setAuthModalOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar activeTab={activeTab} onTabChange={handleTabChange} onOpenAuth={handleOpenAuth} />
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCourse ? 'lesson' : activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeCourse ? (
              <LessonViewer course={activeCourse} onBack={() => setActiveCourse(null)} />
            ) : activeTab === 'discover' ? (
              <CourseCatalog onStartCourse={handleStartCourse} />
            ) : activeTab === 'ai-hub' ? (
              <AICareerHub />
            ) : activeTab === 'classroom' ? (
              <StudentDashboard onStartCourse={handleStartCourse} />
            ) : activeTab === 'opportunities' ? (
              <CommunityJobsHub />
            ) : activeTab === 'leaderboard' ? (
              <GamificationLeaderboard />
            ) : activeTab === 'admin' ? (
              <AdminDashboard />
            ) : (
              <CourseCatalog onStartCourse={handleStartCourse} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      <AuthModal open={authModalOpen} onClose={handleCloseAuth} />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <DashboardContent />
      <Toaster position="top-right" richColors closeButton />
    </AppProvider>
  );
}

export default App;