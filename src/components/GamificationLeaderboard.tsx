import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, Zap, Flame, Star, Crown, TrendingUp, User, MapPin, Gift, Target, Sparkles, Check } from 'lucide-react';
import { leaderboardData, badges as defaultBadges } from '@/constants/mockData';

const rankIcons = [
  { icon: Crown, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { icon: Medal, color: 'text-gray-400', bg: 'bg-gray-400/10' },
  { icon: Award, color: 'text-amber-700', bg: 'bg-amber-700/10' },
];

const challenges = [
  { id: 'c1', title: 'Complete 5 Lessons Today', xp: 200, progress: 3, total: 5, icon: Zap },
  { id: 'c2', title: 'Maintain a 7-Day Streak', xp: 500, progress: 4, total: 7, icon: Flame },
  { id: 'c3', title: 'Score 100% on a Quiz', xp: 300, progress: 0, total: 1, icon: Target },
  { id: 'c4', title: 'Connect with a Mentor', xp: 150, progress: 0, total: 1, icon: Star },
];

export default function GamificationLeaderboard() {
  const { state, dispatch } = useApp();
  const [leaderboardTab, setLeaderboardTab] = useState('national');

  const nextLevelXp = state.gamification.level * 500;
  const currentLevelXp = (state.gamification.level - 1) * 500;
  const levelProgress = Math.round(((state.gamification.xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100);

  const unlockedBadges = state.gamification.badges.filter(b => b.unlocked);
  const lockedBadges = state.gamification.badges.filter(b => !b.unlocked);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20">
          <Trophy className="h-4 w-4 text-amber-500" />
          <span className="text-sm font-medium text-amber-600 dark:text-amber-400">Gamification & Leaderboard</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold">Your Skill Journey</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Earn XP, unlock badges, complete challenges, and compete with learners across Nigeria.
        </p>
      </div>

      {/* Player Stats Card */}
      <Card className="bg-gradient-to-br from-amber-500 to-orange-600 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15)_0%,transparent_60%)]" />
        <CardContent className="relative z-10 p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-3xl font-bold border-2 border-white/30">
              {state.user.name.split(' ').map(n => n[0]).join('')}
            </div>

            {/* Stats */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold">{state.user.name}</h2>
              <p className="text-amber-100 text-sm">{state.user.location}</p>

              <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4">
                <div className="text-center">
                  <p className="text-3xl font-bold">{state.gamification.level}</p>
                  <p className="text-xs text-amber-100">Level</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">{state.gamification.xp.toLocaleString()}</p>
                  <p className="text-xs text-amber-100">Total XP</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">{state.gamification.streak}</p>
                  <p className="text-xs text-amber-100">Day Streak</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">{unlockedBadges.length}</p>
                  <p className="text-xs text-amber-100">Badges</p>
                </div>
              </div>
            </div>

            {/* Level Progress */}
            <div className="w-full md:w-48 text-center">
              <div className="text-sm text-amber-100 mb-1">Level {state.gamification.level} Progress</div>
              <Progress value={levelProgress} className="h-3 bg-white/20" />
              <div className="text-xs text-amber-100 mt-1">
                {state.gamification.xp - currentLevelXp} / {nextLevelXp - currentLevelXp} XP
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leaderboard */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-500" />
                Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Tabs value={leaderboardTab} onValueChange={setLeaderboardTab}>
                <div className="px-6 pb-2">
                  <TabsList>
                    <TabsTrigger value="national">National</TabsTrigger>
                    <TabsTrigger value="lagos">Lagos</TabsTrigger>
                    <TabsTrigger value="kano">Kano</TabsTrigger>
                    <TabsTrigger value="enugu">Enugu</TabsTrigger>
                  </TabsList>
                </div>
                {['national', 'lagos', 'kano', 'enugu'].map(region => (
                  <TabsContent key={region} value={region} className="p-0">
                    <div className="space-y-0.5">
                      {(leaderboardData as any)[region === 'national' ? 'national' : 'regional']?.[region]?.map((entry: any, idx: number) => {
                        const RankIcon = rankIcons[idx]?.icon;
                        return (
                          <motion.div
                            key={entry.rank}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className={`flex items-center gap-3 px-6 py-3 ${
                              idx === 0 ? 'bg-gradient-to-r from-amber-500/5 to-transparent' : ''
                            }`}
                          >
                            <div className="w-8 text-center">
                              {idx < 3 ? (
                                RankIcon && <RankIcon className={`h-5 w-5 mx-auto ${rankIcons[idx].color}`} />
                              ) : (
                                <span className="text-sm font-medium text-muted-foreground">{entry.rank}</span>
                              )}
                            </div>
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-white text-xs font-bold">
                              {entry.name.split(' ').map((n: string) => n[0]).join('')}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate">{entry.name}</p>
                              <p className="text-xs text-muted-foreground">{entry.location}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold">{entry.xp.toLocaleString()}</p>
                              <p className="text-xs text-muted-foreground">Lvl {entry.level}</p>
                            </div>
                            <span className="text-lg">{entry.badge}</span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar: Badges & Challenges */}
        <div className="space-y-4">
          {/* Daily Challenges */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Zap className="h-4 w-4 text-amber-500" />
                Daily Challenges
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {challenges.map(c => {
                const Icon = c.icon;
                const progress = Math.round((c.progress / c.total) * 100);
                return (
                  <div key={c.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 min-w-0">
                        <Icon className="h-4 w-4 text-amber-500 flex-shrink-0" />
                        <span className="truncate">{c.title}</span>
                      </div>
                      <Badge variant="outline" className="text-[10px] flex-shrink-0 ml-2">
                        +{c.xp} XP
                      </Badge>
                    </div>
                    <Progress value={progress} className="h-1.5" />
                    <p className="text-[10px] text-muted-foreground">{c.progress}/{c.total} completed</p>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Badges */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Award className="h-4 w-4 text-amber-500" />
                Badges ({unlockedBadges.length}/{state.gamification.badges.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 gap-2">
                {state.gamification.badges.map(badge => (
                  <div
                    key={badge.id}
                    className={`flex flex-col items-center gap-1 p-2 rounded-lg text-center transition-all ${
                      badge.unlocked
                        ? 'bg-amber-500/10'
                        : 'opacity-30 grayscale'
                    }`}
                    title={badge.name}
                  >
                    <span className="text-xl">{badge.icon}</span>
                    <span className="text-[8px] leading-tight text-muted-foreground">{badge.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}