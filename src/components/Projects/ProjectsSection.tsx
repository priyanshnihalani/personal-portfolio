import React from 'react';
import { ProjectItem } from '../../types/portfolio';
import { ProfiliioCard } from './ProfiliioCard';
import { SanchayaCard } from './SanchayaCard';
import { Sparkles, FolderGit2 } from 'lucide-react';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  searchQuery: string;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects, searchQuery }) => {
  // Filter projects by title, tagline, highlights, or techStack
  const filteredProjects = projects.filter(project => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      project.title.toLowerCase().includes(query) ||
      project.tagline.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.techStack.some(tech => tech.toLowerCase().includes(query)) ||
      project.highlights.some(h => h.toLowerCase().includes(query))
    );
  });

  return (
    <section id="projects" className="w-full max-w-6xl mx-auto px-4 py-12 scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4285F4] animate-pulse"></span>
            <h2 className="text-sm font-semibold tracking-wider uppercase text-gray-500 dark:text-gray-400 font-mono">
              Flagship Engineering Projects
            </h2>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#202124] dark:text-[#E8EAED] mt-1">
            Built from Scratch with Precision
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-doodle text-lg text-gray-500 dark:text-gray-400">
            Interactive widgets inside ⚡
          </span>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-[#303134] rounded-2xl border border-gray-200 dark:border-gray-700 p-8">
          <FolderGit2 className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-gray-700 dark:text-gray-200">
            No projects matched &ldquo;{searchQuery}&rdquo;
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Try searching for &quot;WebRTC&quot;, &quot;Groq AI&quot;, &quot;Prisma&quot;, or &quot;Socket.IO&quot;
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map(project => {
            if (project.id === 'profiliio') {
              return <ProfiliioCard key={project.id} project={project} />;
            }
            if (project.id === 'sanchaya') {
              return <SanchayaCard key={project.id} project={project} />;
            }
            return null;
          })}
        </div>
      )}
    </section>
  );
};
