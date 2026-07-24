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
import { Search, MapPin, Briefcase, Users, Star, Check, Clock, ArrowRight, MessageSquare, ThumbsUp, Bookmark, Heart, Send, Calendar, DollarSign, GraduationCap, Filter } from 'lucide-react';
import { jobs, mentors, communityPosts } from '@/constants/mockData';
import { Job, Mentor } from '@/types';

export default function CommunityJobsHub() {
  const { state, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [jobFilter, setJobFilter] = useState<string>('all');
  const [newComment, setNewComment] = useState('');

  const filteredJobs = jobs.filter(j => {
    const matchesSearch = j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase());
    const matchesType = jobFilter === 'all' || j.type === jobFilter;
    return matchesSearch && matchesType;
  });

  const filteredMentors = mentors.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.specialty.toLowerCase().includes(search.toLowerCase())
  );

  const handleApplyJob = (job: Job) => {
    if (!state.appliedJobs.includes(job.id)) {
      dispatch({ type: 'APPLY_JOB', payload: job.id });
      dispatch({ type: 'ADD_XP', payload: 30 });
      toast.success(`Applied to ${job.title} at ${job.company}! +30 XP`);
    } else {
      toast.error('Already applied to this job');
    }
  };

  const handleBookMentor = (mentor: Mentor) => {
    if (mentor.available) {
      toast.success(`Session booked with ${mentor.name}!`);
      dispatch({ type: 'ADD_XP', payload: 50 });
    } else {
      toast.error(`${mentor.name} is currently unavailable`);
    }
  };

  const handleLikePost = (postId: string) => {
    dispatch({ type: 'TOGGLE_POST_LIKE', payload: postId });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
          <Briefcase className="h-4 w-4 text-blue-500" />
          <span className="text-sm font-medium text-blue-600 dark:text-blue-400">Jobs, Mentors & Community</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold">Opportunities Hub</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Find jobs, connect with expert mentors, and engage with Nigeria's largest skills community.
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search jobs, mentors, or companies..."
          className="pl-10"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <Tabs defaultValue="jobs" className="w-full">
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger value="jobs" className="flex-1 sm:flex-none">
            <Briefcase className="h-4 w-4 mr-2" />
            Jobs ({filteredJobs.length})
          </TabsTrigger>
          <TabsTrigger value="mentors" className="flex-1 sm:flex-none">
            <GraduationCap className="h-4 w-4 mr-2" />
            Mentors ({filteredMentors.length})
          </TabsTrigger>
          <TabsTrigger value="community" className="flex-1 sm:flex-none">
            <MessageSquare className="h-4 w-4 mr-2" />
            Community
          </TabsTrigger>
        </TabsList>

        {/* Jobs Tab */}
        <TabsContent value="jobs" className="space-y-6">
          {/* Job Type Filters */}
          <div className="flex flex-wrap gap-2">
            {['all', 'full-time', 'part-time', 'contract', 'apprenticeship', 'grant'].map(type => (
              <Button
                key={type}
                variant={jobFilter === type ? 'default' : 'outline'}
                size="sm"
                onClick={() => setJobFilter(type)}
                className={jobFilter === type ? 'bg-blue-600 hover:bg-blue-700' : ''}
              >
                {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
              </Button>
            ))}
          </div>

          {/* Job Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredJobs.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <Briefcase className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                <p className="text-lg font-medium">No jobs found</p>
                <p className="text-sm text-muted-foreground">Try adjusting your filters</p>
              </div>
            ) : (
              filteredJobs.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className="h-full">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-base">{job.title}</CardTitle>
                          <CardDescription className="flex items-center gap-1 mt-0.5">
                            <Briefcase className="h-3 w-3" />
                            {job.company}
                          </CardDescription>
                        </div>
                        <Badge variant={job.type === 'grant' ? 'default' : job.type === 'apprenticeship' ? 'secondary' : 'outline'}>
                          {job.type.replace('-', ' ')}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pb-3 space-y-2 text-sm">
                      <div className="flex flex-wrap gap-3 text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="h-3.5 w-3.5" />
                          {job.salary}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          Closes {job.deadline}
                        </span>
                      </div>
                      <p className="text-muted-foreground line-clamp-2">{job.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {job.requirements.slice(0, 3).map(req => (
                          <Badge key={req} variant="secondary" className="text-[10px]">
                            {req}
                          </Badge>
                        ))}
                        {job.requirements.length > 3 && (
                          <Badge variant="secondary" className="text-[10px]">
                            +{job.requirements.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        className="w-full"
                        variant={state.appliedJobs.includes(job.id) ? 'outline' : 'default'}
                        onClick={() => handleApplyJob(job)}
                        disabled={state.appliedJobs.includes(job.id)}
                      >
                        {state.appliedJobs.includes(job.id) ? (
                          <>
                            <Check className="h-4 w-4 mr-1" />
                            Applied
                          </>
                        ) : (
                          <>
                            Apply Now
                            <ArrowRight className="h-4 w-4 ml-1" />
                          </>
                        )}
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        </TabsContent>

        {/* Mentors Tab */}
        <TabsContent value="mentors" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredMentors.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <GraduationCap className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                <p className="text-lg font-medium">No mentors found</p>
              </div>
            ) : (
              filteredMentors.map((mentor, i) => (
                <motion.div
                  key={mentor.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className="h-full">
                    <CardHeader className="pb-3">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-emerald-400 flex items-center justify-center text-white font-bold flex-shrink-0">
                          {mentor.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-base">{mentor.name}</CardTitle>
                            {mentor.verified && <Badge className="bg-blue-500 text-white text-[10px] px-1.5 h-5">Verified</Badge>}
                          </div>
                          <CardDescription className="text-xs">{mentor.title}</CardDescription>
                          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                              {mentor.rating}
                            </span>
                            <span>·</span>
                            <span>{mentor.experience}</span>
                            <span>·</span>
                            <span>{mentor.location}</span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pb-3">
                      <p className="text-sm text-muted-foreground line-clamp-2">{mentor.bio}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {mentor.specialty.split(', ').map(s => (
                          <Badge key={s} variant="secondary" className="text-[10px]">{s}</Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="flex items-center justify-between">
                      <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">{mentor.price}</span>
                      <Button
                        size="sm"
                        variant={mentor.available ? 'default' : 'outline'}
                        onClick={() => handleBookMentor(mentor)}
                        disabled={!mentor.available}
                      >
                        {mentor.available ? 'Book Session' : 'Unavailable'}
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        </TabsContent>

        {/* Community Tab */}
        <TabsContent value="community" className="space-y-4">
          <div className="space-y-4">
            {communityPosts.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                        {post.author.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <CardTitle className="text-sm">{post.author}</CardTitle>
                        <CardDescription className="text-xs">{post.createdAt}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-3 space-y-2">
                    <h4 className="font-semibold text-sm">{post.title}</h4>
                    <p className="text-sm text-muted-foreground">{post.content}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map(tag => (
                        <Badge key={tag} variant="outline" className="text-[10px]">{tag}</Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex items-center gap-4 text-sm text-muted-foreground">
                    <button
                      onClick={() => handleLikePost(post.id)}
                      className={`flex items-center gap-1.5 transition-colors ${
                        post.liked ? 'text-emerald-500' : 'hover:text-foreground'
                      }`}
                    >
                      <ThumbsUp className={`h-4 w-4 ${post.liked ? 'fill-emerald-500' : ''}`} />
                      {post.likes}
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                      <MessageSquare className="h-4 w-4" />
                      {post.comments}
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-foreground transition-colors ml-auto">
                      <Heart className="h-4 w-4" />
                    </button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* New Post */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Share with the Community</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input placeholder="Post title..." />
              <textarea
                className="w-full min-h-[80px] rounded-lg border border-input bg-background px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="What's on your mind?"
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
              />
              <Button className="w-full">
                <Send className="h-4 w-4 mr-2" />
                Post to Community
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}