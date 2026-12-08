import { PageHeading } from '../../../components/common/PageHeading';
import React, { useMemo } from 'react';
import { Youtube, FileText, Sparkles, Compass, ShieldCheck } from 'lucide-react';
import { FocusToolCard } from './FocusToolCard';
import { focusPreferenceService } from '../services/focusPreferenceService';

export const FocusToolSelector = ({ onSelectTool }) => {
  const recentPdfs = useMemo(() => focusPreferenceService.getRecentPdfs(), []);
  const recentYouTube = useMemo(() => focusPreferenceService.getRecentYouTube(), []);

  const lastPdfName = recentPdfs.length > 0 ? recentPdfs[0].name : null;
  const lastYtTitle = recentYouTube.length > 0 ? recentYouTube[0].title : null;

  return (
    <div className="max-w-5xl space-y-6 animate-fadeIn">
      {/* Header Section */}
      <PageHeading title="Focus workspace" description="Choose a lecture or a PDF for your study session." />

      {/* Workspace Cards Grid (Side-by-side on desktop, stacked on mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-2">
        {/* Tool 1: Lecture player */}
        <FocusToolCard
          title="Distraction-Free YouTube"
          description="Watch lectures, tutorials, and playlists in a focused video player."
          icon={Youtube}
          iconBg="bg-rose-500/10 dark:bg-rose-500/20"
          iconColor="text-rose-600 dark:text-rose-400"
          tagText="Lectures & Tutorials"
          lastOpenedText={lastYtTitle}
          onSelect={() => onSelectTool('youtube')}
          buttonText="Open Video Workspace"
        />

        {/* Tool 2: PDF Study Viewer */}
        <FocusToolCard
          title="PDF Study Viewer"
          description="Read, search, bookmark, and annotate your course PDFs."
          icon={FileText}
          iconBg="bg-indigo-500/10 dark:bg-indigo-500/20"
          iconColor="text-indigo-600 dark:text-indigo-400"
          tagText="Documents & Books"
          lastOpenedText={lastPdfName}
          onSelect={() => onSelectTool('pdf')}
          buttonText="Open PDF Workspace"
        />
      </div>

      {/* Subtle Privacy & Architecture Footnote */}
      <div className="pt-6 border-t border-slate-200/60 dark:border-slate-800/60 text-center flex items-center justify-center space-x-2 text-xs text-slate-400">
        <ShieldCheck className="w-4 h-4 text-emerald-500" />
        <span>PDFs and study notes stay in your browser.</span>
      </div>
    </div>
  );
};
