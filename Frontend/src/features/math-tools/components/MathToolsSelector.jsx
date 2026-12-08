import { PageHeading } from '../../../components/common/PageHeading';
import React from 'react';
import { LineChart, Calculator, Box, Sparkles, ShieldCheck, Sigma } from 'lucide-react';
import { MathToolCard } from './MathToolCard';
import { desmosStateUtils } from '../utils/desmosStateUtils';

export const MathToolsSelector = ({ onSelectTool }) => {
  const graphingMeta = desmosStateUtils.getToolMetadata('graphing');
  const scientificMeta = desmosStateUtils.getToolMetadata('scientific');
  const d3Meta = desmosStateUtils.getToolMetadata('3d');

  return (
    <div className="max-w-6xl space-y-6 animate-fadeIn">
      {/* Header */}
      <PageHeading title="Math tools" description="Open a Desmos calculator for graphing, scientific calculations, or 3D modeling." />

      {/* 3 Calculator Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-6 pt-2">
        {/* A. Graphing Calculator */}
        <MathToolCard
          title={graphingMeta.name}
          description={graphingMeta.description}
          badgeText={graphingMeta.badgeText}
          icon={LineChart}
          accentColor="indigo"
          onSelect={() => onSelectTool('graphing')}
          buttonText="Open Graphing"
        />

        {/* B. Scientific Calculator */}
        <MathToolCard
          title={scientificMeta.name}
          description={scientificMeta.description}
          badgeText={scientificMeta.badgeText}
          icon={Calculator}
          accentColor="violet"
          onSelect={() => onSelectTool('scientific')}
          buttonText="Open Scientific"
        />

        {/* C. 3D Calculator */}
        <MathToolCard
          title={d3Meta.name}
          description={d3Meta.description}
          badgeText={d3Meta.badgeText}
          icon={Box}
          accentColor="emerald"
          onSelect={() => onSelectTool('3d')}
          buttonText="Open 3D Math"
        />
      </div>

      {/* Footnote */}
      <div className="pt-6 border-t border-slate-200/60 dark:border-slate-800/60 text-center flex items-center justify-center space-x-2 text-xs text-slate-400">
        <ShieldCheck className="w-4 h-4 text-emerald-500" />
        <span>Powered by the official Desmos v1.12 API. Expressions and graphs are saved locally to your device.</span>
      </div>
    </div>
  );
};
