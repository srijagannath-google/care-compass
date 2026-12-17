import React, { useState } from 'react';
import { 
  MessageSquare, 
  Users, 
  HeartHandshake, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Heart, 
  Send, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  MapPin, 
  Sparkles, 
  Clock, 
  Flag, 
  X, 
  ChevronRight, 
  ChevronDown, 
  Building2, 
  ExternalLink, 
  FileText, 
  Scale, 
  ThumbsUp, 
  Bookmark, 
  BookOpen, 
  PhoneCall, 
  Eye, 
  UserCheck, 
  Info,
  Shield,
  HelpCircle,
  Truck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { 
  Persona, 
  ForumThread, 
  ForumComment, 
  CommunityGroup, 
  CommunityResourceItem, 
  ModerationQueueItem 
} from '../../types';
import { 
  COMMUNITY_BULLETINS, 
  INITIAL_FORUM_THREADS, 
  COMMUNITY_GROUPS, 
  COMMUNITY_RESOURCES, 
  INITIAL_MODERATION_QUEUE,
  CommunityBulletin 
} from '../../data/communityData';

interface CommunityHubViewProps {
  activePersona: Persona;
  onNavigateTab: (tabId: string) => void;
  defaultSubTab?: 'forum' | 'groups' | 'resources' | 'moderation';
}

export const CommunityHubView: React.FC<CommunityHubViewProps> = ({
  activePersona,
  onNavigateTab,
  defaultSubTab = 'forum'
}) => {
  // Determine if viewing as an official state caseworker or agency staff
  const isAgencyRole = 
    activePersona.category === 'Agency Staff' || 
    activePersona.category === 'State Leadership' || 
    activePersona.id === 'ticarol' || 
    activePersona.id === 'sarah' || 
    activePersona.id === 'david';

  // Navigation Sub-tabs
  const [subTab, setSubTab] = useState<'forum' | 'groups' | 'resources' | 'moderation'>(
    isAgencyRole && defaultSubTab === 'forum' ? 'forum' : defaultSubTab
  );

  // Moderator View Toggle (Agency staff default true, but anyone can view moderation demo)
  const [isModeratorView, setIsModeratorView] = useState<boolean>(isAgencyRole);

  // Data States
  const [threads, setThreads] = useState<ForumThread[]>(INITIAL_FORUM_THREADS);
  const [groups, setGroups] = useState<CommunityGroup[]>(COMMUNITY_GROUPS);
  const [resources, setResources] = useState<CommunityResourceItem[]>(COMMUNITY_RESOURCES);
  const [moderationQueue, setModerationQueue] = useState<ModerationQueueItem[]>(INITIAL_MODERATION_QUEUE);
  const [bulletins] = useState<CommunityBulletin[]>(COMMUNITY_BULLETINS);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCounty, setSelectedCounty] = useState<string>('All');

  // Expanded thread details
  const [expandedThreadId, setExpandedThreadId] = useState<string | null>('thread-1');
  const [newReplyText, setNewReplyText] = useState<{ [threadId: string]: string }>({});

  // Modals
  const [isNewThreadModalOpen, setIsNewThreadModalOpen] = useState(false);
  const [isNewResourceModalOpen, setIsNewResourceModalOpen] = useState(false);
  const [reportModalItem, setReportModalItem] = useState<{ title: string; id: string } | null>(null);
  const [reportReason, setReportReason] = useState('Contains personal phone number or private address');
  const [actionSuccessNotice, setActionSuccessNotice] = useState<string | null>(null);

  // New Thread Form
  const [newThreadTitle, setNewThreadTitle] = useState('');
  const [newThreadCategory, setNewThreadCategory] = useState<ForumThread['category']>('Dementia & Memory Care');
  const [newThreadCounty, setNewThreadCounty] = useState('Cook County');
  const [newThreadContent, setNewThreadContent] = useState('');
  const [newThreadTags, setNewThreadTags] = useState('MemoryCare, Respite');
  const [requestDoaReview, setRequestDoaReview] = useState(true);

  // New Resource Form
  const [newResTitle, setNewResTitle] = useState('');
  const [newResCategory, setNewResCategory] = useState<CommunityResourceItem['category']>('Durable Medical Equipment');
  const [newResCounty, setNewResCounty] = useState('Cook County');
  const [newResCity, setNewResCity] = useState('Chicago');
  const [newResCondition, setNewResCondition] = useState<CommunityResourceItem['condition']>('Gently Used (Sanitized)');
  const [newResDescription, setNewResDescription] = useState('');
  const [newResClaimMethod, setNewResClaimMethod] = useState('');

  // Notification helper
  const showToast = (message: string) => {
    setActionSuccessNotice(message);
    setTimeout(() => {
      setActionSuccessNotice(null);
    }, 4500);
  };

  // Upvote Thread
  const handleLikeThread = (threadId: string) => {
    setThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        return { ...t, likes: t.likes + 1 };
      }
      return t;
    }));
  };

  // Add Comment to Thread
  const handleAddReply = (threadId: string) => {
    const text = newReplyText[threadId]?.trim();
    if (!text) return;

    const newComment: ForumComment = {
      id: `c-${Date.now()}`,
      authorName: activePersona.name,
      authorRole: isModeratorView ? `${activePersona.role || activePersona.roleTitle} (IDoA Verified)` : (activePersona.role || 'Community Caregiver'),
      authorAvatar: activePersona.avatar || activePersona.name.substring(0, 2),
      isDoaStaff: isModeratorView,
      isOfficialAnswer: isModeratorView,
      timestamp: 'Just now',
      content: text,
      likes: 1
    };

    setThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        return {
          ...t,
          commentsCount: t.commentsCount + 1,
          comments: [...t.comments, newComment]
        };
      }
      return t;
    }));

    setNewReplyText(prev => ({ ...prev, [threadId]: '' }));
    showToast(isModeratorView ? 'Official IDoA Response published to community thread.' : 'Reply posted! Scanned and protected under DoA privacy safeguards.');
  };

  // Create New Thread
  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newThreadTitle.trim() || !newThreadContent.trim()) return;

    const parsedTags = newThreadTags.split(',').map(tag => tag.trim().replace(/^#/, '')).filter(Boolean);

    const createdThread: ForumThread = {
      id: `thread-${Date.now()}`,
      title: newThreadTitle.trim(),
      category: newThreadCategory,
      county: newThreadCounty,
      authorName: activePersona.name,
      authorRole: activePersona.role || activePersona.roleTitle || 'Illinois Caregiver',
      authorAvatar: activePersona.avatar || activePersona.name.substring(0, 2),
      timestamp: 'Just now',
      content: newThreadContent.trim(),
      tags: parsedTags.length > 0 ? parsedTags : ['CaregiverSupport'],
      likes: 1,
      commentsCount: 0,
      comments: [],
      moderationStatus: 'approved',
      pinnedByDoa: false,
      doaStaffVerified: isModeratorView,
      doaOfficialResponse: isModeratorView ? {
        staffName: activePersona.name,
        staffRole: activePersona.role || 'IDoA Specialist',
        agency: 'Illinois Department on Aging',
        responseDate: 'Just now',
        message: 'This topic has been verified by IDoA staff as an approved public discussion under 320 ILCS 70.',
        statutoryCitation: '320 ILCS 70 / Act 4509'
      } : undefined
    };

    setThreads([createdThread, ...threads]);
    setIsNewThreadModalOpen(false);
    setNewThreadTitle('');
    setNewThreadContent('');
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
    showToast('Your discussion topic has been published! Monitored by the IDoA Caregiver Division.');
  };

  // Join or Leave a Group
  const handleToggleJoinGroup = (groupId: string) => {
    setGroups(prev => prev.map(g => {
      if (g.id === groupId) {
        const nextState = !g.isJoined;
        if (nextState) {
          confetti({ particleCount: 50, spread: 70, origin: { y: 0.5 } });
          showToast(`Welcome! You have joined "${g.name}". You will receive meeting reminders.`);
        } else {
          showToast(`You have left "${g.name}".`);
        }
        return {
          ...g,
          isJoined: nextState,
          memberCount: nextState ? g.memberCount + 1 : Math.max(1, g.memberCount - 1)
        };
      }
      return g;
    }));
  };

  // RSVP for a meeting
  const handleRsvpMeeting = (group: CommunityGroup) => {
    confetti({ particleCount: 60, spread: 80, origin: { y: 0.5 } });
    showToast(`RSVP Confirmed for ${group.nextMeetingDate}! We emailed the secure access details to your file.`);
  };

  // Share / Donate a Resource
  const handleCreateResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResTitle.trim() || !newResDescription.trim()) return;

    const createdResource: CommunityResourceItem = {
      id: `res-${Date.now()}`,
      title: newResTitle.trim(),
      category: newResCategory,
      description: newResDescription.trim(),
      donorOrLenderName: `${activePersona.name} (${activePersona.role || 'Community Member'})`,
      county: newResCounty,
      city: newResCity,
      condition: newResCondition,
      status: 'Available',
      datePosted: 'Today',
      doaInspected: true,
      contactOrClaimMethod: newResClaimMethod.trim() || 'Coordinated through IDoA local Area Agency on Aging (AAA).',
      moderationStatus: 'approved'
    };

    setResources([createdResource, ...resources]);
    setIsNewResourceModalOpen(false);
    setNewResTitle('');
    setNewResDescription('');
    setNewResClaimMethod('');
    confetti({ particleCount: 55, spread: 70, origin: { y: 0.6 } });
    showToast('Thank you! Your community resource is now listed on the state exchange.');
  };

  // Reserve a Resource Item
  const handleClaimResource = (resItem: CommunityResourceItem) => {
    setResources(prev => prev.map(r => {
      if (r.id === resItem.id) {
        return { ...r, status: 'Reserved' };
      }
      return r;
    }));
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    showToast(`Reserved "${resItem.title}"! Local AAA coordinator notified for pickup/delivery.`);
  };

  // Submit Content Report
  const handleSubmitReport = () => {
    if (!reportModalItem) return;

    const newModItem: ModerationQueueItem = {
      id: `mod-${Date.now()}`,
      type: 'thread',
      submittedBy: activePersona.name,
      submissionDate: 'Just now',
      title: `Report on: ${reportModalItem.title}`,
      contentSummary: `Flagged by community user: "${reportReason}"`,
      status: 'pending',
      reasonFlagged: reportReason,
      urgency: 'high',
      category: 'Community Safety Report'
    };

    setModerationQueue([newModItem, ...moderationQueue]);
    setReportModalItem(null);
    showToast('Report submitted directly to the IDoA Caregiver Moderation Queue. Our team will review within 2 business hours.');
  };

  // Moderator Action: Approve / Resolve / Redact / Reject
  const handleModeratorAction = (itemId: string, action: 'approve' | 'redact' | 'dismiss' | 'reject') => {
    setModerationQueue(prev => prev.map(item => {
      if (item.id === itemId) {
        if (action === 'approve') {
          return { ...item, status: 'approved' };
        } else if (action === 'reject') {
          return { ...item, status: 'rejected' };
        } else {
          return { ...item, status: 'approved' };
        }
      }
      return item;
    }));

    if (action === 'approve') {
      showToast('Item approved and verified by IDoA CCU Staff.');
    } else if (action === 'redact') {
      showToast('Protected Information redacted. Compliant version approved for public exchange.');
    } else {
      showToast('Moderation action logged in IDoA Compliance Audit Trail.');
    }
  };

  // Filter threads
  const filteredThreads = threads.filter(thread => {
    const matchesCategory = selectedCategory === 'All' || thread.category === selectedCategory;
    const matchesCounty = selectedCounty === 'All' || thread.county.toLowerCase().includes(selectedCounty.toLowerCase());
    const matchesSearch = 
      searchQuery === '' ||
      thread.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thread.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thread.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesCounty && matchesSearch;
  });

  // Filter groups
  const filteredGroups = groups.filter(group => {
    const matchesCategory = selectedCategory === 'All' || group.category === selectedCategory;
    const matchesCounty = selectedCounty === 'All' || group.countyOrRegion.toLowerCase().includes(selectedCounty.toLowerCase());
    const matchesSearch = 
      searchQuery === '' ||
      group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.topics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesCounty && matchesSearch;
  });

  // Filter resources
  const filteredResources = resources.filter(res => {
    const matchesCategory = selectedCategory === 'All' || res.category === selectedCategory;
    const matchesCounty = selectedCounty === 'All' || res.county.toLowerCase().includes(selectedCounty.toLowerCase());
    const matchesSearch = 
      searchQuery === '' ||
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesCounty && matchesSearch;
  });

  const pendingModerationCount = moderationQueue.filter(m => m.status === 'pending' || m.status === 'flagged').length;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Action Success Toast Banner */}
      {actionSuccessNotice && (
        <div className="fixed top-20 right-4 z-50 max-w-md bg-emerald-900 text-white p-4 rounded-2xl shadow-2xl border border-emerald-400 flex items-start gap-3 animate-in slide-in-from-top-4 duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
          <div className="text-xs font-semibold leading-relaxed">
            {actionSuccessNotice}
          </div>
          <button 
            onClick={() => setActionSuccessNotice(null)}
            className="text-emerald-300 hover:text-white p-1 ml-auto"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Hero Header & Statutory Supervision Banner */}
      <div className="bg-gradient-to-r from-[#0F385A] via-[#1E5B8C] to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        {/* Subtle Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 right-20 w-64 h-64 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Illinois Department on Aging • Official Moderated Community</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              Caregiver Community Exchange & Peer Support
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
              A trusted, state-supervised mutual aid network where Illinois family caregivers, grandparents, veterans, and older adults connect, share practical coping advice, exchange medical equipment, and join peer support circles—<strong>all actively moderated by IDoA CCU specialists under 320 ILCS 70</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-300">
              <span className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-lg backdrop-blur-xs">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>HIPAA & Privacy Safe</span>
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-lg backdrop-blur-xs">
                <Scale className="w-3.5 h-3.5 text-amber-300" />
                <span>Public Act 103-588 / 320 ILCS 70</span>
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-lg backdrop-blur-xs">
                <UserCheck className="w-3.5 h-3.5 text-blue-300" />
                <span>IDoA Certified Moderation Desk (Active)</span>
              </span>
            </div>
          </div>

          {/* Quick Stats & Moderator Mode Switcher */}
          <div className="shrink-0 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 flex flex-col gap-3 min-w-[240px]">
            <div className="flex items-center justify-between text-xs font-bold text-slate-200 pb-2 border-b border-white/10">
              <span>Community Telemetry</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px]">
                Live
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="p-2 rounded-xl bg-slate-900/40">
                <div className="text-lg font-black text-amber-300">{threads.length}</div>
                <div className="text-[10px] text-slate-300 font-semibold">Active Threads</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/40">
                <div className="text-lg font-black text-emerald-300">{groups.length}</div>
                <div className="text-[10px] text-slate-300 font-semibold">Peer Groups</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/40">
                <div className="text-lg font-black text-blue-300">{resources.length}</div>
                <div className="text-[10px] text-slate-300 font-semibold">Shared Items</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/40">
                <div className="text-lg font-black text-purple-300">12</div>
                <div className="text-[10px] text-slate-300 font-semibold">CCU Staff Online</div>
              </div>
            </div>

            {/* Toggle Moderator View */}
            <button
              onClick={() => {
                const nextVal = !isModeratorView;
                setIsModeratorView(nextVal);
                if (nextVal) {
                  showToast('Switched to DoA Moderator View: Moderation controls and badges unlocked.');
                } else {
                  showToast('Switched to Standard Caregiver Community View.');
                }
              }}
              className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                isModeratorView 
                  ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-xs' 
                  : 'bg-white/15 hover:bg-white/25 text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
              <span>{isModeratorView ? 'DoA Moderator View (Active)' : 'Enable Moderator Demo'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Pinned DoA Bulletins & Emergency Alerts Carousel / Banner */}
      <div className="bg-amber-50/80 border border-amber-200/90 rounded-2xl p-4 sm:p-5 shadow-2xs">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-amber-200/60">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-amber-400 text-slate-950 flex items-center justify-center font-bold text-xs">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-black uppercase tracking-wider text-amber-950">
              State Agency Community Bulletins & Mutual Aid Advisories
            </span>
          </div>
          <span className="text-[11px] font-bold text-amber-800 hidden sm:inline">
            Directly from Illinois Department on Aging
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {bulletins.map((b) => (
            <div 
              key={b.id} 
              className="p-3.5 rounded-xl bg-white border border-amber-200 shadow-2xs flex flex-col justify-between hover:shadow-xs transition"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                    {b.category}
                  </span>
                  <span className="text-[10px] text-slate-400">{b.date}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 leading-snug">
                  {b.title}
                </h4>
                <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-3">
                  {b.content}
                </p>
              </div>

              <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-medium">
                <span className="truncate max-w-[150px]">{b.pinnedBy}</span>
                {b.actionLabel && (
                  <button 
                    onClick={() => onNavigateTab('caregiver')}
                    className="text-amber-800 hover:text-amber-900 font-bold hover:underline flex items-center gap-0.5 shrink-0"
                  >
                    <span>{b.actionLabel}</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Sub-Navigation Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setSubTab('forum')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
              subTab === 'forum'
                ? 'bg-[#0F385A] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <MessageSquare className="w-4 h-4 text-amber-300" />
            <span>Community Forum & Board</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
              subTab === 'forum' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
            }`}>
              {threads.length}
            </span>
          </button>

          <button
            onClick={() => setSubTab('groups')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
              subTab === 'groups'
                ? 'bg-emerald-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Users className="w-4 h-4 text-emerald-300" />
            <span>Peer Support Groups</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
              subTab === 'groups' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
            }`}>
              {groups.length}
            </span>
          </button>

          <button
            onClick={() => setSubTab('resources')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
              subTab === 'resources'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <HeartHandshake className="w-4 h-4 text-blue-300" />
            <span>Resource & Equipment Lending</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
              subTab === 'resources' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
            }`}>
              {resources.length}
            </span>
          </button>

          <button
            onClick={() => setSubTab('moderation')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
              subTab === 'moderation'
                ? 'bg-purple-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-purple-300" />
            <span>DoA Moderation Desk</span>
            {pendingModerationCount > 0 && (
              <span className="bg-rose-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-black">
                {pendingModerationCount}
              </span>
            )}
          </button>
        </div>

        {/* Action Buttons on right */}
        <div className="flex items-center gap-2 shrink-0">
          {subTab === 'forum' && (
            <button
              onClick={() => setIsNewThreadModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black transition shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Post New Topic</span>
            </button>
          )}

          {subTab === 'resources' && (
            <button
              onClick={() => setIsNewResourceModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Offer / Donate Resource</span>
            </button>
          )}

          {subTab === 'groups' && (
            <button
              onClick={() => {
                showToast('Facilitator application link sent to your IDoA account profile.');
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Request Group in My County</span>
            </button>
          )}
        </div>
      </div>

      {/* Global Filter & Search Controls (for Forum, Groups, Resources) */}
      {subTab !== 'moderation' && (
        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search discussions, groups, or medical equipment (e.g. Alzheimer's, Rollator, Kinship, Peoria)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0F385A] focus:border-transparent outline-none"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category & County Filters */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-xl text-xs">
              <Filter className="w-3.5 h-3.5 text-slate-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-transparent text-xs font-bold text-slate-700 outline-none cursor-pointer"
              >
                <option value="All">All Categories</option>
                <option value="Dementia & Memory Care">Dementia & Memory Care</option>
                <option value="Kinship & Grandparents">Kinship & Grandparents</option>
                <option value="Veterans & Families">Veterans & Families</option>
                <option value="Respite & Self-Care">Respite & Self-Care</option>
                <option value="Medicaid & Financial Advice">Medicaid & Financial Advice</option>
                <option value="Equipment & Supplies">Equipment & Supplies</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-xl text-xs">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              <select
                value={selectedCounty}
                onChange={(e) => setSelectedCounty(e.target.value)}
                className="bg-transparent text-xs font-bold text-slate-700 outline-none cursor-pointer"
              >
                <option value="All">All Illinois Counties</option>
                <option value="Cook">Cook County (Chicago / Suburbs)</option>
                <option value="DuPage">DuPage County</option>
                <option value="Peoria">Peoria County</option>
                <option value="Sangamon">Sangamon County (Springfield)</option>
                <option value="St. Clair">St. Clair County</option>
                <option value="Lake">Lake County</option>
                <option value="Statewide">Statewide Illinois</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-VIEW 1: COMMUNITY FORUM & MESSAGE BOARD                               */}
      {/* ========================================================================= */}
      {subTab === 'forum' && (
        <div className="space-y-4">
          
          {/* Moderation Guarantee Note */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                <strong>IDoA Moderation Guarantee:</strong> All medical and statutory advice is reviewed by Illinois Area Agency on Aging (AAA) case managers. Personal health information is protected under HIPAA safe harbor standards.
              </span>
            </div>
            <button
              onClick={() => setSubTab('moderation')}
              className="text-xs font-bold text-blue-700 hover:text-blue-900 hover:underline shrink-0 hidden sm:inline"
            >
              View Moderation Standards &rarr;
            </button>
          </div>

          {filteredThreads.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
              <MessageSquare className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-sm font-bold text-slate-800">No discussions match your filter</h3>
              <p className="text-xs text-slate-500">
                Try selecting &ldquo;All Categories&rdquo; or clearing your search term.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedCounty('All');
                  setSearchQuery('');
                }}
                className="px-3 py-1.5 rounded-lg bg-[#0F385A] text-white text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredThreads.map((thread) => {
                const isExpanded = expandedThreadId === thread.id;

                return (
                  <div
                    key={thread.id}
                    className={`bg-white rounded-2xl border transition-all ${
                      thread.pinnedByDoa 
                        ? 'border-amber-300 ring-1 ring-amber-300/40 shadow-xs' 
                        : 'border-slate-200 shadow-2xs hover:border-slate-300'
                    }`}
                  >
                    {/* Thread Header */}
                    <div className="p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1.5 flex-1 min-w-0">
                          
                          {/* Badges Row */}
                          <div className="flex flex-wrap items-center gap-2">
                            {thread.pinnedByDoa && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-black border border-amber-300">
                                <Sparkles className="w-3 h-3 text-amber-600" />
                                <span>Pinned by DoA Staff</span>
                              </span>
                            )}

                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                              {thread.category}
                            </span>

                            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-500">
                              <MapPin className="w-3 h-3 text-slate-400" />
                              <span>{thread.county}</span>
                            </span>

                            <span className="text-[10px] text-slate-400">
                              &bull; {thread.timestamp}
                            </span>
                          </div>

                          {/* Thread Title */}
                          <h3 
                            onClick={() => setExpandedThreadId(isExpanded ? null : thread.id)}
                            className="text-base font-bold text-slate-900 hover:text-[#0F385A] cursor-pointer leading-snug transition"
                          >
                            {thread.title}
                          </h3>

                          {/* Author Byline */}
                          <div className="flex items-center gap-2 text-xs text-slate-600">
                            <div className="w-5 h-5 rounded-full bg-[#0F385A] text-white flex items-center justify-center text-[10px] font-bold">
                              {thread.authorAvatar || 'IL'}
                            </div>
                            <span className="font-semibold text-slate-800">{thread.authorName}</span>
                            <span className="text-[11px] text-slate-400">({thread.authorRole})</span>
                            {thread.doaStaffVerified && (
                              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                <span>DoA Vetted</span>
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Right: Expand / Report */}
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => setReportModalItem({ title: thread.title, id: thread.id })}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition"
                            title="Report post to IDoA Moderator"
                          >
                            <Flag className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => setExpandedThreadId(isExpanded ? null : thread.id)}
                            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition"
                            aria-label={isExpanded ? 'Collapse discussion' : 'Expand discussion'}
                          >
                            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                          </button>
                        </div>
                      </div>

                      {/* Content Preview / Full Text */}
                      <p className={`text-xs sm:text-sm text-slate-700 leading-relaxed mt-3 ${isExpanded ? '' : 'line-clamp-2'}`}>
                        {thread.content}
                      </p>

                      {/* Tags */}
                      {thread.tags && thread.tags.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-2 border-t border-slate-100">
                          {thread.tags.map((tag, idx) => (
                            <span 
                              key={idx}
                              className="text-[10px] font-semibold text-blue-700 bg-blue-50/80 px-2 py-0.5 rounded-md hover:bg-blue-100 cursor-pointer"
                              onClick={() => setSearchQuery(tag)}
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Interaction Bar */}
                      <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100 text-xs">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleLikeThread(thread.id)}
                            className="flex items-center gap-1.5 text-slate-600 hover:text-rose-600 transition font-bold"
                          >
                            <Heart className="w-4 h-4 text-rose-500 fill-rose-100" />
                            <span>{thread.likes} Helpful</span>
                          </button>

                          <button
                            onClick={() => setExpandedThreadId(isExpanded ? null : thread.id)}
                            className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition font-bold"
                          >
                            <MessageSquare className="w-4 h-4 text-slate-400" />
                            <span>{thread.commentsCount} {thread.commentsCount === 1 ? 'Reply' : 'Replies'}</span>
                          </button>
                        </div>

                        <button
                          onClick={() => setExpandedThreadId(isExpanded ? null : thread.id)}
                          className="text-xs font-bold text-[#0F385A] hover:underline flex items-center gap-1"
                        >
                          <span>{isExpanded ? 'Hide Thread' : 'Join Discussion'}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* EXPANDED SECTION: Official DoA Response + Comments + Reply Input */}
                    {isExpanded && (
                      <div className="bg-slate-50/70 border-t border-slate-200 p-4 sm:p-5 space-y-4 rounded-b-2xl">
                        
                        {/* 1. Official IDoA Caseworker Response Box (if present) */}
                        {thread.doaOfficialResponse && (
                          <div className="p-4 rounded-xl bg-amber-50/90 border border-amber-300/80 shadow-2xs space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-md bg-[#0F385A] text-amber-300 flex items-center justify-center font-black text-xs">
                                  IL
                                </div>
                                <div>
                                  <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                                    <span>Official IDoA Response: {thread.doaOfficialResponse.staffName}</span>
                                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-amber-200 text-amber-950">
                                      Verified Staff
                                    </span>
                                  </div>
                                  <div className="text-[10px] text-slate-500">
                                    {thread.doaOfficialResponse.agency} &bull; {thread.doaOfficialResponse.responseDate}
                                  </div>
                                </div>
                              </div>
                              <ShieldCheck className="w-4 h-4 text-emerald-600" />
                            </div>

                            <p className="text-xs text-slate-800 leading-relaxed pl-8">
                              {thread.doaOfficialResponse.message}
                            </p>

                            {thread.doaOfficialResponse.statutoryCitation && (
                              <div className="text-[11px] font-semibold text-slate-600 pl-8 pt-1 flex items-center gap-1">
                                <Scale className="w-3 h-3 text-[#0F385A]" />
                                <span>Statutory Authority: <strong>{thread.doaOfficialResponse.statutoryCitation}</strong></span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* 2. Community Comments List */}
                        {thread.comments && thread.comments.length > 0 && (
                          <div className="space-y-3 pl-2 sm:pl-4">
                            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                              Community Caregiver Replies ({thread.comments.length})
                            </div>

                            {thread.comments.map((comment) => (
                              <div key={comment.id} className="p-3 rounded-xl bg-white border border-slate-200 space-y-1.5">
                                <div className="flex items-center justify-between text-xs">
                                  <div className="flex items-center gap-2">
                                    <div className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[10px] font-bold">
                                      {comment.authorAvatar || 'IL'}
                                    </div>
                                    <span className="font-bold text-slate-900">{comment.authorName}</span>
                                    <span className="text-[10px] text-slate-400">({comment.authorRole})</span>
                                  </div>
                                  <span className="text-[10px] text-slate-400">{comment.timestamp}</span>
                                </div>

                                <p className="text-xs text-slate-700 leading-relaxed pl-7">
                                  {comment.content}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* 3. Reply Input Box */}
                        <div className="flex items-start gap-2 pt-2 border-t border-slate-200">
                          <div className="w-7 h-7 rounded-lg bg-[#0F385A] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                            {activePersona.avatar || 'IL'}
                          </div>
                          <div className="flex-1 space-y-2">
                            <textarea
                              rows={2}
                              value={newReplyText[thread.id] || ''}
                              onChange={(e) => setNewReplyText({ ...newReplyText, [thread.id]: e.target.value })}
                              placeholder={
                                isModeratorView 
                                  ? `Post official IDoA guidance as ${activePersona.name}...` 
                                  : `Add a supportive reply or practical tip as ${activePersona.name}...`
                              }
                              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0F385A] focus:border-transparent outline-none bg-white"
                            />
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] text-slate-500 flex items-center gap-1">
                                <Shield className="w-3 h-3 text-emerald-600" />
                                <span>DoA automatic HIPAA & contact filtering enabled.</span>
                              </span>
                              <button
                                onClick={() => handleAddReply(thread.id)}
                                className="px-3 py-1.5 rounded-xl bg-[#0F385A] hover:bg-[#1E5B8C] text-white text-xs font-bold transition flex items-center gap-1 shadow-xs"
                              >
                                <Send className="w-3 h-3" />
                                <span>{isModeratorView ? 'Post Official Reply' : 'Post Reply'}</span>
                              </button>
                            </div>
                          </div>
                        </div>

                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-VIEW 2: PEER SUPPORT GROUPS (CIRCLES HELPING EACH OTHER)              */}
      {/* ========================================================================= */}
      {subTab === 'groups' && (
        <div className="space-y-4">
          
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>
                <strong>Vetted Illinois Peer Support Circles:</strong> All caregiver cohorts are sponsored by IDoA and facilitated by licensed social workers or certified peer specialists under Act 4509. Free to attend.
              </span>
            </div>
            <span className="text-[11px] font-bold text-emerald-800 hidden sm:inline">
              Virtual, Hybrid & In-Person
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGroups.map((group) => (
              <div 
                key={group.id} 
                className={`bg-white rounded-2xl border p-5 transition flex flex-col justify-between ${
                  group.isJoined 
                    ? 'border-emerald-400 ring-1 ring-emerald-300 shadow-xs' 
                    : 'border-slate-200 shadow-2xs hover:border-slate-300'
                }`}
              >
                <div className="space-y-3">
                  {/* Category & Status */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                      {group.category}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                      group.format === 'Virtual (Zoom)' 
                        ? 'bg-blue-100 text-blue-800' 
                        : group.format === 'Hybrid' 
                        ? 'bg-purple-100 text-purple-800' 
                        : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      <Calendar className="w-3 h-3" />
                      <span>{group.format}</span>
                    </span>
                  </div>

                  {/* Group Name & Description */}
                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {group.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {group.description}
                    </p>
                  </div>

                  {/* Schedule & Location */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5 text-xs text-slate-700">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#0F385A] shrink-0" />
                      <span><strong>Schedule:</strong> {group.meetingSchedule}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      <span className="truncate"><strong>Location:</strong> {group.locationOrPlatform}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-[11px]">
                      <UserCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Facilitator: {group.facilitatorName} ({group.facilitatorTitle})</span>
                    </div>
                  </div>

                  {/* Focus Topics */}
                  {group.topics && group.topics.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1 pt-1">
                      {group.topics.map((t, idx) => (
                        <span key={idx} className="text-[10px] font-medium bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md border border-emerald-100">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer Controls: Join / RSVP / Member count */}
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="text-slate-500 font-semibold text-[11px] flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span>{group.memberCount} Members</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleRsvpMeeting(group)}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold transition flex items-center gap-1"
                      title="RSVP for next upcoming session"
                    >
                      <Calendar className="w-3 h-3 text-slate-500" />
                      <span>RSVP Session</span>
                    </button>

                    <button
                      onClick={() => handleToggleJoinGroup(group.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-xs ${
                        group.isJoined
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300'
                          : 'bg-emerald-800 hover:bg-emerald-700 text-white'
                      }`}
                    >
                      {group.isJoined ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Joined Circle</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Join Group</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-VIEW 3: COMMUNITY RESOURCE & EQUIPMENT LENDING EXCHANGE               */}
      {/* ========================================================================= */}
      {subTab === 'resources' && (
        <div className="space-y-4">
          
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-blue-50 border border-blue-200 text-xs text-blue-950">
            <div className="flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-blue-700 shrink-0" />
              <span>
                <strong>Free Durable Medical Equipment & Lending Closet:</strong> Sanitized and certified by Illinois Area Agencies on Aging (AAAs). Available at zero cost for seniors and caregivers waiting for Medicaid/Medicare authorizations.
              </span>
            </div>
            <button
              onClick={() => setIsNewResourceModalOpen(true)}
              className="text-xs font-bold text-blue-800 hover:underline shrink-0 hidden sm:inline"
            >
              + Donate an Item &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredResources.map((item) => (
              <div 
                key={item.id} 
                className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-2xs hover:border-slate-300 transition flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-200">
                      {item.category}
                    </span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                      item.status === 'Available'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="space-y-1 text-xs text-slate-500 pt-1">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{item.city}, {item.county}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{item.condition} &bull; DoA Inspected</span>
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Donor: {item.donorOrLenderName}
                    </div>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[10px] text-slate-400">{item.datePosted}</span>
                  
                  {item.status === 'Available' ? (
                    <button
                      onClick={() => handleClaimResource(item)}
                      className="px-3 py-1.5 rounded-xl bg-[#0F385A] hover:bg-[#1E5B8C] text-white text-xs font-bold transition shadow-xs flex items-center gap-1"
                    >
                      <Truck className="w-3 h-3" />
                      <span>Reserve Item</span>
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-slate-400">
                      Currently Reserved
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-VIEW 4: DoA MODERATION & GOVERNANCE CENTER                            */}
      {/* ========================================================================= */}
      {subTab === 'moderation' && (
        <div className="space-y-6">
          
          {/* Moderation Authority Banner */}
          <div className="bg-purple-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-800/80 border border-purple-400/40 text-purple-200 text-xs font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>State Regulatory Authority: 320 ILCS 70 / Act 4509 Section 25</span>
              </div>

              <h2 className="text-2xl font-black text-white">
                Illinois Department on Aging (IDoA) Moderation Desk
              </h2>

              <p className="text-xs sm:text-sm text-purple-100 leading-relaxed">
                Under State law, the Illinois Department on Aging actively monitors the community exchange to ensure <strong>HIPAA & privacy compliance</strong>, eliminate exploitative solicitations, ensure <strong>factual accuracy of Medicaid/CCP rules</strong>, and coordinate rapid intervention with Adult Protective Services (APS) whenever elder neglect or crisis is detected.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-purple-200">
                <span>&bull; Zero tolerance for unverified fee solicitations</span>
                <span>&bull; Redaction of phone/social security numbers</span>
                <span>&bull; Official state legal citation cross-referencing</span>
              </div>
            </div>
          </div>

          {/* Live Moderation Queue & Flagged Items */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Active Moderation Queue (Items Pending Caseworker Review)
                </h3>
                <p className="text-xs text-slate-500">
                  Posts, comments, or shared medical resources awaiting state safety and PII clearance.
                </p>
              </div>

              <span className="text-xs font-black px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                {moderationQueue.filter(q => q.status === 'pending' || q.status === 'flagged').length} Pending Review
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {moderationQueue.map((item) => (
                <div key={item.id} className="p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-slate-50/60 transition">
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-md uppercase ${
                        item.urgency === 'high' 
                          ? 'bg-rose-100 text-rose-800 border border-rose-300' 
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {item.urgency} Urgency
                      </span>

                      <span className="text-xs font-bold text-purple-900">
                        {item.category}
                      </span>

                      <span className="text-[10px] text-slate-400">
                        &bull; Submitted by {item.submittedBy} ({item.submissionDate})
                      </span>
                    </div>

                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                      {item.title}
                    </h4>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.contentSummary}
                    </p>

                    {item.reasonFlagged && (
                      <div className="text-[11px] font-semibold text-rose-700 bg-rose-50 p-2 rounded-lg border border-rose-200 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                        <span>Flag Rationale: {item.reasonFlagged}</span>
                      </div>
                    )}
                  </div>

                  {/* Moderator Action Buttons */}
                  <div className="flex items-center gap-2 shrink-0">
                    {item.status === 'approved' ? (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Approved & Verified</span>
                      </span>
                    ) : item.status === 'rejected' ? (
                      <span className="text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200 flex items-center gap-1">
                        <X className="w-3.5 h-3.5 text-rose-600" />
                        <span>Rejected (Violation)</span>
                      </span>
                    ) : (
                      <>
                        <button
                          onClick={() => handleModeratorAction(item.id, 'redact')}
                          className="px-3 py-1.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold transition"
                          title="Auto-Redact Phone/Address and Approve"
                        >
                          Redact PII & Approve
                        </button>

                        <button
                          onClick={() => handleModeratorAction(item.id, 'approve')}
                          className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold transition shadow-xs"
                        >
                          Approve Post
                        </button>

                        <button
                          onClick={() => handleModeratorAction(item.id, 'reject')}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 text-xs font-bold transition"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Statutory Moderation Standards Accordion / Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#0F385A]" />
              <span>State of Illinois Caregiver Moderation Charter (320 ILCS 70)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-600">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="font-bold text-slate-900">1. Medical & Benefit Safeguards</div>
                <p>Peer advice cannot substitute for formal DON-R clinical assessments. Certified state answers carry the gold IDoA shield.</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="font-bold text-slate-900">2. HIPAA & Vulnerable Adult Protection</div>
                <p>Zero sharing of unmasked SSNs, Medicaid IDs, private residential phone numbers, or photos of non-consenting vulnerable adults.</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="font-bold text-slate-900">3. Rapid APS Hotline Escalation</div>
                <p>Mentions of self-harm, elder abuse, or abandonment automatically trigger an alert to the Adult Protective Services hotline (1-866-800-1409).</p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1: NEW DISCUSSION TOPIC (POST NEW THREAD)                           */}
      {/* ========================================================================= */}
      {isNewThreadModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[#0F385A]" />
                <h3 className="text-base font-bold text-slate-900">
                  Start a Community Discussion
                </h3>
              </div>
              <button 
                onClick={() => setIsNewThreadModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateThread} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Topic Title *
                </label>
                <input
                  type="text"
                  required
                  value={newThreadTitle}
                  onChange={(e) => setNewThreadTitle(e.target.value)}
                  placeholder="e.g. Tips for helping mom accept home caregiver visits in DuPage..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0F385A] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={newThreadCategory}
                    onChange={(e) => setNewThreadCategory(e.target.value as ForumThread['category'])}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0F385A] outline-none"
                  >
                    <option value="Dementia & Memory Care">Dementia & Memory Care</option>
                    <option value="Kinship & Grandparents">Kinship & Grandparents</option>
                    <option value="Veterans & Families">Veterans & Families</option>
                    <option value="Respite & Self-Care">Respite & Self-Care</option>
                    <option value="Medicaid & Financial Advice">Medicaid & Financial Advice</option>
                    <option value="Equipment & Supplies">Equipment & Supplies</option>
                    <option value="General Mutual Aid">General Mutual Aid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your County *
                  </label>
                  <select
                    value={newThreadCounty}
                    onChange={(e) => setNewThreadCounty(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0F385A] outline-none"
                  >
                    <option value="Cook County">Cook County</option>
                    <option value="DuPage County">DuPage County</option>
                    <option value="Peoria County">Peoria County</option>
                    <option value="Sangamon County">Sangamon County</option>
                    <option value="St. Clair County">St. Clair County</option>
                    <option value="Lake County">Lake County</option>
                    <option value="Statewide Illinois">Statewide Illinois</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Discussion Content *
                </label>
                <textarea
                  rows={4}
                  required
                  value={newThreadContent}
                  onChange={(e) => setNewThreadContent(e.target.value)}
                  placeholder="Share your question, experience, or practical tip for other Illinois caregivers..."
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0F385A] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={newThreadTags}
                  onChange={(e) => setNewThreadTags(e.target.value)}
                  placeholder="Alzheimers, RespiteVoucher, BathingHacks"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0F385A] outline-none"
                />
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-bold">IDoA Moderation Safeguard:</span>
                  <p className="text-[11px] leading-relaxed">
                    Please do not post private contact information, social security numbers, or exact addresses. Illinois Department on Aging staff pre-screens discussions for community privacy.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsNewThreadModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#0F385A] hover:bg-[#1E5B8C] text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publish Discussion</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: DONATE / OFFER A RESOURCE                                        */}
      {/* ========================================================================= */}
      {isNewResourceModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-5 h-5 text-blue-700" />
                <h3 className="text-base font-bold text-slate-900">
                  Share / Donate Medical Equipment or Resource
                </h3>
              </div>
              <button 
                onClick={() => setIsNewResourceModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateResource} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Item or Resource Title *
                </label>
                <input
                  type="text"
                  required
                  value={newResTitle}
                  onChange={(e) => setNewResTitle(e.target.value)}
                  placeholder="e.g. Invacare Lightweight Transport Chair with Brakes"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0F385A] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={newResCategory}
                    onChange={(e) => setNewResCategory(e.target.value as CommunityResourceItem['category'])}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0F385A] outline-none"
                  >
                    <option value="Durable Medical Equipment">Durable Medical Equipment</option>
                    <option value="Respite & Companion Exchange">Respite & Companion Exchange</option>
                    <option value="Sensory & Memory Kits">Sensory & Memory Kits</option>
                    <option value="Nutritional & Daily Supplies">Nutritional & Daily Supplies</option>
                    <option value="Caregiver Guides & Toolkits">Caregiver Guides & Toolkits</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Condition *
                  </label>
                  <select
                    value={newResCondition}
                    onChange={(e) => setNewResCondition(e.target.value as CommunityResourceItem['condition'])}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0F385A] outline-none"
                  >
                    <option value="Gently Used (Sanitized)">Gently Used (Sanitized)</option>
                    <option value="Brand New">Brand New</option>
                    <option value="Digital / Guide">Digital / Guide</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    County *
                  </label>
                  <input
                    type="text"
                    required
                    value={newResCounty}
                    onChange={(e) => setNewResCounty(e.target.value)}
                    placeholder="e.g. DuPage County"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0F385A] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    City / Town *
                  </label>
                  <input
                    type="text"
                    required
                    value={newResCity}
                    onChange={(e) => setNewResCity(e.target.value)}
                    placeholder="e.g. Naperville"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0F385A] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Item Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={newResDescription}
                  onChange={(e) => setNewResDescription(e.target.value)}
                  placeholder="Detail the specifications, weight capacity, condition, and any accessories included..."
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0F385A] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Pickup / Delivery Instructions
                </label>
                <input
                  type="text"
                  value={newResClaimMethod}
                  onChange={(e) => setNewResClaimMethod(e.target.value)}
                  placeholder="e.g. Drop-off at local Senior Center or arrange contactless porch pickup"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0F385A] outline-none"
                />
              </div>

              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div className="text-[11px] leading-relaxed">
                  All equipment donations are certified clean and safety-inspected through local Area Agency on Aging (AAA) volunteer closets.
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsNewResourceModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>List Resource</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: REPORT TO DoA MODERATOR                                          */}
      {/* ========================================================================= */}
      {reportModalItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-rose-600">
                <Flag className="w-5 h-5" />
                <h3 className="text-base font-bold text-slate-900">
                  Report to IDoA Moderator
                </h3>
              </div>
              <button 
                onClick={() => setReportModalItem(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              You are flagging: <strong>&ldquo;{reportModalItem.title}&rdquo;</strong> for review by Illinois Department on Aging staff.
            </p>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                Reason for Reporting:
              </label>
              <select
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-rose-500 outline-none"
              >
                <option value="Contains personal phone number or private address">Contains personal phone number or private address (PII)</option>
                <option value="Potentially misleading Medicaid/benefit advice">Potentially misleading Medicaid or state benefit advice</option>
                <option value="Commercial solicitation or unvetted private fee offer">Commercial solicitation or unvetted private fee offer</option>
                <option value="Disrespectful or inappropriate tone">Disrespectful or inappropriate tone</option>
                <option value="Urgent elder safety or crisis concern (Forward to APS)">Urgent elder safety or crisis concern (Forward to APS)</option>
              </select>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-500">
              IDoA CCU moderators investigate flagged content within 2 business hours. If immediate safety is at risk, please call Adult Protective Services at 1-866-800-1409.
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setReportModalItem(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitReport}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5"
              >
                <Flag className="w-3.5 h-3.5" />
                <span>Submit Report</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
