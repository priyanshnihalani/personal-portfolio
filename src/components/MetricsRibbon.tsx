import React, { useState } from 'react';
import { MetricItem } from '../types/portfolio';
import { sound } from '../utils/soundEngine';
import { Zap, Users, DollarSign, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface MetricsRibbonProps {
  metrics: MetricItem[];
}

export const MetricsRibbon: React.FC<MetricsRibbonProps> = ({ metrics }) => {
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="w-5 h-5 text-[#34A853]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#4285F4]" />;
      case 'DollarSign':
        return <DollarSign className="w-5 h-5 text-[#FBBC05]" />;
      default:
        return <Zap className="w-5 h-5 text-[#4285F4]" />;
    }
  };

  const getBorderColor = (color: string) => {
    switch (color) {
      case 'green':
        return 'hover:border-[#34A853] dark:hover:border-[#34A853]';
      case 'blue':
        return 'hover:border-[#4285F4] dark:hover:border-[#4285F4]';
      case 'yellow':
        return 'hover:border-[#FBBC05] dark:hover:border-[#FBBC05]';
      default:
        return 'hover:border-[#EA4335] dark:hover:border-[#EA4335]';
    }
  };

  const getBadgeBg = (color: string) => {
    switch (color) {
      case 'green':
        return 'bg-green-50 dark:bg-green-950/40 text-[#188038] dark:text-[#81C995] border-green-200 dark:border-green-800';
      case 'blue':
        return 'bg-blue-50 dark:bg-blue-950/40 text-[#1A73E8] dark:text-[#8AB4F8] border-blue-200 dark:border-blue-800';
      case 'yellow':
        return 'bg-yellow-50 dark:bg-yellow-950/40 text-[#B06000] dark:text-[#FDD663] border-yellow-200 dark:border-yellow-800';
      default:
        return 'bg-red-50 dark:bg-red-950/40 text-[#D93025] dark:text-[#F28B82] border-red-200 dark:border-red-800';
    }
  };

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#34A853] animate-pulse"></span>
            <h2 className="text-sm font-semibold tracking-wider uppercase text-gray-500 dark:text-gray-400 font-mono">
              Engineering Proof & Impact
            </h2>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-[#202124] dark:text-[#E8EAED] mt-0.5">
            Production Wins That Scaled
          </p>
        </div>
        <span className="hidden sm:inline-block font-doodle text-lg text-gray-400 rotate-[-1deg]">
          Real systems, measured results 📈
        </span>
      </div>

      {/* 3-Card Metrics Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {metrics.map((metric) => {
          const isSelected = selectedMetric === metric.id;
          return (
            <div
              key={metric.id}
              onClick={() => {
                sound.playPop(520, 0.06);
                setSelectedMetric(isSelected ? null : metric.id);
              }}
              className={`relative bg-white dark:bg-[#303134] rounded-2xl p-6 border border-gray-200 dark:border-gray-700/80 shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer group ${getBorderColor(
                metric.color
              )} ${isSelected ? 'ring-2 ring-blue-400 dark:ring-blue-600' : ''}`}
            >
              {/* Top Accent Icon & Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/80 border border-gray-100 dark:border-gray-700 group-hover:scale-110 transition-transform">
                  {getIcon(metric.iconName)}
                </div>
                <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${getBadgeBg(metric.color)}`}>
                  {metric.subtext}
                </span>
              </div>

              {/* Stat Big Headline */}
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202124] dark:text-white font-mono">
                  {metric.stat}
                </span>
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                  {metric.label}
                </span>
              </div>

              {/* Detail paragraph */}
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-3 leading-relaxed">
                {metric.detail}
              </p>

              {/* Bottom interactive hint */}
              <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700/60 flex items-center justify-between text-xs text-gray-400 group-hover:text-blue-500 transition-colors">
                <span className="font-doodle text-sm">
                  {isSelected ? 'Active impact view' : 'Click to highlight key win'}
                </span>
                {isSelected ? (
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                ) : (
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
