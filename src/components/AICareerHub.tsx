import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Sparkles, Brain, Target, FileText, Lightbulb, ArrowRight, Zap, Check, Loader2 } from 'lucide-react';
import { Roadmap } from '@/types';

const aiTools = [
  {
    id: 'tutor',
    title: 'AI Skill Tutor',
    description: 'Chat with an AI tutor about any skill. Get instant answers, explanations, and practice problems.',
    icon: Brain,
    gradient: 'from-violet-500 to-purple-600',
    color: 'text-violet-500',
  },
  {
    id: 'roadmap',
    title: 'Skill Roadmap Generator',
    description: 'Tell us your goal and get a personalized day-by-day learning roadmap with resources.',
    icon: Target,
    gradient: 'from-emerald-500 to-teal-600',
    color: 'text-emerald-500',
  },
  {
    id: 'cv',
    title: 'Smart CV Builder',
    description: 'Build a professional CV with AI-powered suggestions tailored for the Nigerian job market.',
    icon: FileText,
    gradient: 'from-blue-500 to-cyan-600',
    color: 'text-blue-500',
  },
  {
    id: 'quiz',
    title: 'AI Quiz Generator',
    description: 'Generate practice quizzes from any course material to test your knowledge.',
    icon: Lightbulb,
    gradient: 'from-amber-500 to-orange-600',
    color: 'text-amber-500',
  },
];

export default function AICareerHub() {
  const { state, dispatch } = useApp();
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [goal, setGoal] = useState('');
  const [generating, setGenerating] = useState(false);

  const handleGenerateRoadmap = () => {
    if (!goal.trim()) {
      toast.error('Please enter your skill goal');
      return;
    }
    setGenerating(true);
    setTimeout(() => {
      const newRoadmap: Roadmap = {
        id: `roadmap-${Date.now()}`,
        title: `Roadmap to ${goal}`,
        goal: goal,
        duration: '12 weeks',
        steps: Array.from({ length: 12 }, (_, i) => ({
          day: i + 1,
          title: `Week ${i + 1}: ${['Foundation', 'Core Concepts', 'Practice', 'Advanced Topics', 'Projects', 'Review', 'Specialization', 'Real-world Apps', 'Portfolio', 'Job Prep', 'Networking', 'Mastery'][i]}`,
          description: `Focus on building ${goal.toLowerCase()} skills through structured learning and practice.`,
          resources: ['Course materials', 'Practice exercises', 'Community forums'],
          completed: false,
        })),
        createdAt: new Date().toISOString(),
      };
      dispatch({ type: 'ADD_ROADMAP', payload: newRoadmap });
      dispatch({ type: 'ADD_XP', payload: 100 });
      setGenerating(false);
      toast.success('Roadmap generated! +100 XP');
    }, 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-500/10 to-purple-500/10 border border-violet-500/20">
          <Sparkles className="h-4 w-4 text-violet-500" />
          <span className="text-sm font-medium text-violet-600 dark:text-violet-400">AI-Powered Career Tools</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold">Your AI Career Hub</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Leverage artificial intelligence to accelerate your learning, plan your career path,
          build your CV, and test your knowledge — all tailored for the Nigerian market.
        </p>
      </div>

      {/* AI Tools Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {aiTools.map((tool, i) => {
          const Icon = tool.icon;
          return (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg h-full ${
                  activeTool === tool.id ? 'ring-2 ring-offset-2' : ''
                }`}
                style={activeTool === tool.id ? { ringColor: tool.color } : {}}
                onClick={() => setActiveTool(activeTool === tool.id ? null : tool.id)}
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center mb-2`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-base">{tool.title}</CardTitle>
                  <CardDescription className="text-xs">{tool.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Active Tool Panel */}
      {activeTool && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {activeTool === 'roadmap' && (
            <Card className="border-emerald-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-emerald-500" />
                  Generate Your Skill Roadmap
                </CardTitle>
                <CardDescription>
                  Tell us what you want to achieve, and we'll create a personalized learning roadmap.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">What skill do you want to master?</label>
                  <Input
                    placeholder="e.g., Become a professional UI/UX designer in 3 months"
                    value={goal}
                    onChange={e => setGoal(e.target.value)}
                  />
                </div>
                <Button
                  className="bg-emerald-600 hover:bg-emerald-700"
                  onClick={handleGenerateRoadmap}
                  disabled={generating}
                >
                  {generating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Generate Roadmap
                    </>
                  )}
                </Button>

                {state.roadmaps.length > 0 && (
                  <div className="space-y-3 mt-6">
                    <h3 className="text-sm font-semibold">Your Roadmaps</h3>
                    {state.roadmaps.map(r => (
                      <div key={r.id} className="rounded-lg border p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-sm">{r.title}</h4>
                          <Badge variant="outline">{r.duration}</Badge>
                        </div>
                        <div className="space-y-2">
                          {r.steps.slice(0, 4).map(step => (
                            <div key={step.day} className="flex items-center gap-3 text-sm">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                                step.completed ? 'bg-emerald-500 text-white' : 'bg-muted text-muted-foreground'
                              }`}>
                                {step.completed ? <Check className="h-3 w-3" /> : step.day}
                              </div>
                              <span className={step.completed ? 'line-through text-muted-foreground' : ''}>
                                {step.title}
                              </span>
                            </div>
                          ))}
                          {r.steps.length > 4 && (
                            <p className="text-xs text-muted-foreground pl-9">+{r.steps.length - 4} more steps</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {activeTool === 'tutor' && (
            <Card className="border-violet-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-violet-500" />
                  AI Skill Tutor
                </CardTitle>
                <CardDescription>
                  Ask anything about any skill. Get instant, personalized guidance.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg bg-muted/50 p-6 text-center">
                  <Brain className="h-12 w-12 mx-auto text-violet-500/50 mb-3" />
                  <p className="text-sm text-muted-foreground">
                    Type your question below and get AI-powered answers tailored to your skill level.
                  </p>
                </div>
                <div className="flex gap-2">
                  <Input placeholder="Ask about any skill or topic..." />
                  <Button variant="default">
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTool === 'cv' && (
            <Card className="border-blue-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-500" />
                  Smart CV Builder
                </CardTitle>
                <CardDescription>
                  Create a professional CV optimized for Nigerian employers.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <Input defaultValue={state.user.name} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input defaultValue={state.user.email} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone</label>
                    <Input defaultValue={state.user.phone} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Location</label>
                    <Input defaultValue={state.user.location} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Skills (comma separated)</label>
                  <Input defaultValue={state.user.skills.join(', ')} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Professional Summary</label>
                  <Textarea placeholder="Write a brief summary of your experience and goals..." />
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Sparkles className="h-4 w-4" />
                  Generate CV with AI
                </Button>
              </CardContent>
            </Card>
          )}

          {activeTool === 'quiz' && (
            <Card className="border-amber-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-amber-500" />
                  AI Quiz Generator
                </CardTitle>
                <CardDescription>
                  Test your knowledge with AI-generated quizzes from any course topic.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg bg-muted/50 p-6 text-center">
                  <Lightbulb className="h-12 w-12 mx-auto text-amber-500/50 mb-3" />
                  <p className="text-sm text-muted-foreground">
                    Select a topic and difficulty level to generate a personalized quiz.
                  </p>
                </div>
                <div className="flex gap-2">
                  <Input placeholder="Enter a topic..." />
                  <Button variant="default" className="bg-amber-600 hover:bg-amber-700">
                    Generate Quiz
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>
      )}
    </div>
  );
}