import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { Check, ChevronLeft, ChevronRight, Play, FileText, Headphones, Star, Award, Zap, Clock, BookOpen, X } from 'lucide-react';
import { Course, Lesson } from '@/types';

interface LessonViewerProps {
  course: Course;
  onBack: () => void;
}

export default function LessonViewer({ course, onBack }: LessonViewerProps) {
  const { state, dispatch } = useApp();
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  const currentLesson = course.lessons[currentLessonIndex];
  const completedCount = course.lessons.filter(l => state.completedLessons.includes(l.id)).length;
  const progress = Math.round((completedCount / course.lessons.length) * 100);
  const isLastLesson = currentLessonIndex === course.lessons.length - 1;
  const allCompleted = course.lessons.every(l => state.completedLessons.includes(l.id));

  const handleCompleteLesson = () => {
    if (!state.completedLessons.includes(currentLesson.id)) {
      dispatch({ type: 'COMPLETE_LESSON', payload: currentLesson.id });
      dispatch({ type: 'ADD_XP', payload: 50 });
      toast.success('Lesson completed! +50 XP');
    }

    if (currentLesson.quiz && !showQuiz) {
      setShowQuiz(true);
    } else if (isLastLesson) {
      dispatch({ type: 'COMPLETE_COURSE', payload: course.id });
      dispatch({ type: 'ADD_XP', payload: course.xpReward });
      toast.success(`🎉 ${course.title} completed! +${course.xpReward} XP`);
      setShowCertificate(true);
    } else {
      setCurrentLessonIndex(prev => Math.min(prev + 1, course.lessons.length - 1));
    }
  };

  const handleQuizSubmit = () => {
    if (!currentLesson.quiz) return;
    let correct = 0;
    currentLesson.quiz.questions.forEach(q => {
      if (quizAnswers[q.id] === q.correctIndex) correct++;
    });
    const score = Math.round((correct / currentLesson.quiz.questions.length) * 100);
    setQuizSubmitted(true);
    if (score >= 80) {
      dispatch({ type: 'ADD_XP', payload: 100 });
      toast.success(`Quiz score: ${score}%! +100 XP`);
    } else {
      toast.error(`Quiz score: ${score}%. Try again to earn XP!`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Back */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold truncate">{course.title}</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>{course.instructor}</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
              {course.rating}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium">{progress}%</div>
          <Progress value={progress} className="w-24 h-2" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lesson Sidebar */}
        <div className="lg:col-span-1 order-2 lg:order-1">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Course Lessons ({course.lessons.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 p-2">
              {course.lessons.map((lesson, i) => {
                const isActive = i === currentLessonIndex;
                const isCompleted = state.completedLessons.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    onClick={() => {
                      setCurrentLessonIndex(i);
                      setShowQuiz(false);
                      setQuizSubmitted(false);
                      setQuizAnswers({});
                    }}
                    className={`w-full text-left flex items-center gap-3 p-3 rounded-lg text-sm transition-all ${
                      isActive
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : isCompleted
                        ? 'text-muted-foreground'
                        : 'hover:bg-accent'
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 ${
                      isCompleted
                        ? 'bg-emerald-500 text-white'
                        : isActive
                        ? 'bg-emerald-500/20 text-emerald-600'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {isCompleted ? <Check className="h-3.5 w-3.5" /> : i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`truncate ${isActive ? 'font-medium' : ''}`}>{lesson.title}</p>
                      <p className="text-[10px] text-muted-foreground">{lesson.duration}</p>
                    </div>
                    <div className="flex gap-1">
                      {lesson.videoUrl && <Play className="h-3 w-3 text-muted-foreground" />}
                      {lesson.audioUrl && <Headphones className="h-3 w-3 text-muted-foreground" />}
                      {lesson.pdfUrl && <FileText className="h-3 w-3 text-muted-foreground" />}
                    </div>
                  </button>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 order-1 lg:order-2 space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentLesson.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">
                      Lesson {currentLessonIndex + 1} of {course.lessons.length}
                    </Badge>
                    <div className="flex gap-1">
                      {currentLesson.videoUrl && <Badge variant="secondary"><Play className="h-3 w-3 mr-1" />Video</Badge>}
                      {currentLesson.audioUrl && <Badge variant="secondary"><Headphones className="h-3 w-3 mr-1" />Audio</Badge>}
                      {currentLesson.pdfUrl && <Badge variant="secondary"><FileText className="h-3 w-3 mr-1" />PDF</Badge>}
                    </div>
                  </div>
                  <CardTitle className="text-xl mt-2">{currentLesson.title}</CardTitle>
                  <CardDescription className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {currentLesson.duration}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Media Player Placeholder */}
                  {currentLesson.videoUrl && (
                    <div className="aspect-video rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                      <Play className="h-16 w-16 text-white/50" />
                    </div>
                  )}

                  {/* Lesson Content */}
                  <div className="prose prose-sm dark:prose-invert max-w-none">
                    <p>{currentLesson.content}</p>
                  </div>

                  {/* Quiz */}
                  {showQuiz && currentLesson.quiz && !quizSubmitted && (
                    <div className="rounded-lg border p-4 space-y-4">
                      <h3 className="font-semibold flex items-center gap-2">
                        <Zap className="h-4 w-4 text-amber-500" />
                        Quiz: Test Your Knowledge
                      </h3>
                      {currentLesson.quiz.questions.map((q, qi) => (
                        <div key={q.id} className="space-y-2">
                          <p className="text-sm font-medium">{qi + 1}. {q.text}</p>
                          <div className="space-y-1.5">
                            {q.options.map((opt, oi) => (
                              <button
                                key={oi}
                                onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: oi }))}
                                className={`w-full text-left p-2.5 rounded-lg text-sm border transition-all ${
                                  quizAnswers[q.id] === oi
                                    ? 'border-emerald-500 bg-emerald-500/10'
                                    : 'border-border hover:border-muted-foreground/30'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                      <Button onClick={handleQuizSubmit} className="w-full">
                        Submit Answers
                      </Button>
                    </div>
                  )}

                  {/* Quiz Results */}
                  {quizSubmitted && currentLesson.quiz && (
                    <div className="rounded-lg border p-4 text-center">
                      <Award className="h-10 w-10 mx-auto text-amber-500 mb-2" />
                      <h3 className="font-semibold">Quiz Completed!</h3>
                      <p className="text-sm text-muted-foreground">
                        {Object.keys(quizAnswers).length === currentLesson.quiz.questions.length
                          ? 'Great job! You can now proceed.'
                          : 'Answer all questions to get your score.'}
                      </p>
                    </div>
                  )}

                  {/* Certificate */}
                  {showCertificate && (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="rounded-xl border-2 border-emerald-500/30 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/20 p-8 text-center space-y-4"
                    >
                      <Award className="h-16 w-16 mx-auto text-emerald-500" />
                      <h2 className="text-2xl font-bold">Certificate of Completion</h2>
                      <p className="text-muted-foreground">
                        This certifies that <span className="font-semibold">{state.user.name}</span> has successfully completed
                      </p>
                      <h3 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                        {course.title}
                      </h3>
                      <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                        <span>Duration: {course.duration}</span>
                        <span>Level: {course.level}</span>
                      </div>
                      <Badge className="bg-emerald-500 text-white text-sm px-4 py-1">
                        <Award className="h-4 w-4 mr-1" />
                        Verified by SkillNova
                      </Badge>
                    </motion.div>
                  )}
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentLessonIndex(prev => Math.max(0, prev - 1))}
                    disabled={currentLessonIndex === 0}
                  >
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Previous
                  </Button>
                  <Button
                    onClick={handleCompleteLesson}
                    disabled={showQuiz && !quizSubmitted}
                  >
                    {showQuiz ? (quizSubmitted ? 'Continue' : 'Complete Quiz First') : isLastLesson ? 'Complete Course' : 'Complete & Next'}
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}