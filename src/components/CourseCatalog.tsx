import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Search, Star, Clock, Users, BookOpen, ArrowRight, Sparkles, Zap, Trophy, Globe, GraduationCap, Code, Leaf, Sun, Palette, Wrench } from 'lucide-react';
import { courses, stats } from '@/constants/mockData';
import { Course } from '@/types';

const categoryIcons: Record<string, any> = {
  vocational: Wrench,
  digital: Code,
};

const categoryColors: Record<string, string> = {
  vocational: 'from-amber-500 to-orange-600',
  digital: 'from-blue-500 to-cyan-600',
};

interface CourseCatalogProps {
  onStartCourse: (course: Course) => void;
}

export default function CourseCatalog({ onStartCourse }: CourseCatalogProps) {
  const { state, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filtered = courses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || c.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleEnroll = (course: Course) => {
    if (!state.enrolledCourses.includes(course.id)) {
      dispatch({ type: 'ENROLL_COURSE', payload: course.id });
      dispatch({ type: 'ADD_XP', payload: 50 });
      toast.success(`Enrolled in ${course.title}! +50 XP`);
    }
    onStartCourse(course);
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-blue-800 p-8 md:p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_60%)]" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-emerald-200 mb-4">
            <Sparkles className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wider">Nigeria's #1 Skills Platform</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white max-w-2xl leading-tight">
            Build Your Future with{' '}
            <span className="text-yellow-300">Nigerian Skills</span>
          </h1>
          <p className="text-emerald-100 mt-4 max-w-xl text-lg">
            Learn vocational & digital skills, connect with mentors, and find opportunities across Nigeria.
          </p>

          <div className="flex flex-wrap gap-6 mt-8">
            {[
              { label: 'Active Learners', value: stats.students, icon: Users },
              { label: 'Courses', value: stats.courses, icon: BookOpen },
              { label: 'Mentors', value: stats.mentors, icon: GraduationCap },
              { label: 'Job Opportunities', value: stats.jobs, icon: ArrowRight },
            ].map(s => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="flex items-center gap-2 text-white">
                  <Icon className="h-5 w-5 text-emerald-200" />
                  <div>
                    <p className="text-lg font-bold">{s.value}</p>
                    <p className="text-xs text-emerald-200">{s.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full bg-blue-500/20 blur-3xl" />
      </section>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search courses, skills, or topics..."
            className="pl-10"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {['all', 'vocational', 'digital'].map(cat => (
            <Button
              key={cat}
              variant={categoryFilter === cat ? 'default' : 'outline'}
              size="sm"
              onClick={() => setCategoryFilter(cat)}
              className={categoryFilter === cat ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
            >
              {cat === 'all' ? 'All' : cat === 'vocational' ? 'Vocational' : 'Digital'}
            </Button>
          ))}
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <Search className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
            <p className="text-lg font-medium">No courses found</p>
            <p className="text-sm text-muted-foreground mt-1">Try a different search term</p>
          </div>
        ) : (
          filtered.map((course, i) => {
            const CatIcon = categoryIcons[course.category];
            const isEnrolled = state.enrolledCourses.includes(course.id);
            const progress = isEnrolled
              ? Math.round((course.lessons.filter(l => state.completedLessons.includes(l.id)).length / course.lessons.length) * 100)
              : 0;

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                  <div className={`relative h-40 bg-gradient-to-br ${categoryColors[course.category]} flex items-center justify-center`}>
                    <CatIcon className="h-16 w-16 text-white/30" />
                    <Badge className="absolute top-3 left-3 bg-white/20 text-white border-0 backdrop-blur-sm">
                      {course.level}
                    </Badge>
                    <Badge className="absolute top-3 right-3 bg-white/20 text-white border-0 backdrop-blur-sm">
                      {course.duration}
                    </Badge>
                    {isEnrolled && progress > 0 && (
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
                        <div
                          className="h-full bg-white/80 transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    )}
                  </div>
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                      <span className="capitalize">{course.category}</span>
                      <span>·</span>
                      <span>{course.instructor}</span>
                    </div>
                    <CardTitle className="text-base leading-tight">{course.title}</CardTitle>
                    <CardDescription className="line-clamp-2 text-xs">{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 pt-0">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {course.tags.slice(0, 3).map(tag => (
                        <Badge key={tag} variant="secondary" className="text-[10px]">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                          {course.rating}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {course.enrolledCount.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-3 w-3" />
                          {course.lessons.length}
                        </span>
                      </div>
                      <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                        <Zap className="h-3 w-3" />
                        +{course.xpReward} XP
                      </span>
                    </div>
                  </CardContent>
                  <div className="px-6 pb-4 pt-0">
                    <Button
                      className="w-full"
                      variant={isEnrolled ? 'outline' : 'default'}
                      onClick={() => handleEnroll(course)}
                    >
                      {isEnrolled ? `Continue (${progress}%)` : 'Enroll Now'}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}