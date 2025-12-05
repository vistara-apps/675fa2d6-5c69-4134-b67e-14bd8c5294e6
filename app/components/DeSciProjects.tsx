'use client';

import { Cpu, Database, TrendingUp, CheckCircle2 } from 'lucide-react';

const projects = [
  {
    id: 1,
    name: 'Protein Folding Research',
    category: 'Computational Biology',
    type: 'compute',
    contributed: '48 hrs',
    earned: '$156.80',
    progress: 67,
    participants: 1247,
  },
  {
    id: 2,
    name: 'Climate Model Training',
    category: 'Environmental Science',
    type: 'data',
    contributed: '2.4 GB',
    earned: '$89.40',
    progress: 45,
    participants: 892,
  },
  {
    id: 3,
    name: 'Drug Discovery AI',
    category: 'Pharmaceutical Research',
    type: 'compute',
    contributed: '108 hrs',
    earned: '$421.60',
    progress: 89,
    participants: 2156,
  },
];

export function DeSciProjects() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-fg">DeSci Projects</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-colors duration-200">
          <Database className="w-4 h-4" />
          Browse Projects
        </button>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="gradient-border p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-accent/10 rounded-lg">
                  {project.type === 'compute' ? (
                    <Cpu className="w-6 h-6 text-accent" />
                  ) : (
                    <Database className="w-6 h-6 text-accent" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-fg">{project.name}</h3>
                  <p className="text-sm text-text-secondary">{project.category}</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent/20 text-accent">
                {project.type === 'compute' ? 'Compute' : 'Data'}
              </span>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-text-secondary">Project Progress</span>
                <span className="text-sm font-medium text-fg">{project.progress}%</span>
              </div>
              <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-300"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <p className="text-text-secondary text-sm mb-1">Contributed</p>
                <p className="text-lg font-bold text-fg">{project.contributed}</p>
              </div>
              <div>
                <p className="text-text-secondary text-sm mb-1">Earned</p>
                <p className="text-lg font-bold text-success">{project.earned}</p>
              </div>
              <div>
                <p className="text-text-secondary text-sm mb-1">Participants</p>
                <p className="text-lg font-bold text-fg">{project.participants}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-colors duration-200">
                <TrendingUp className="w-4 h-4" />
                Increase Contribution
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-2 bg-surface hover:bg-surface/80 text-fg rounded-lg font-medium transition-colors duration-200">
                <CheckCircle2 className="w-4 h-4" />
                Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
