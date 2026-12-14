import { BookOpen, Brain, Compass, Megaphone, Users } from 'lucide-react';
import { useState } from 'react';
import { PROJECT_GOALS } from '../../data/infopackData';
import type { GoalItem } from '../../types/infopack';

function GoalIcon({ name }: { name: GoalItem['iconName'] }) {
  const cls = 'h-4 w-4 text-light-secondary shrink-0';
  switch (name) {
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'brain':
      return <Brain className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={cls} aria-hidden="true" />;
  }
}

export function GoalsSection() {
  const [activeGoalId, setActiveGoalId] = useState<string>(PROJECT_GOALS[0].id);
  const selectedGoal =
    PROJECT_GOALS.find((g) => g.id === activeGoalId) ?? PROJECT_GOALS[0];

  return (
    <section
      id="objectives"
      className="bg-light-surface-container-low border-y border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-5">
        {/* Poster Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-light-outline-variant pb-2.5 text-light-on-surface-variant">
          <span className="font-label text-[0.6875rem] tracking-widest uppercase whitespace-nowrap">
            FIELD NOTES &nbsp;|&nbsp; CORE OBJECTIVES
          </span>
          <span className="font-label text-[0.6875rem] tracking-widest uppercase text-light-primary font-semibold whitespace-nowrap">
            5 GOALS &nbsp;|&nbsp; PREVENTIVE CARE
          </span>
        </div>

        <div className="flex flex-row items-end justify-between gap-4">
          <h2 className="poster-section-title text-light-primary uppercase text-balance shrink-0">
            FIVE <span className="text-light-secondary">GOALS</span>
          </h2>
          <p className="font-body text-[0.875rem] leading-snug text-light-on-surface-variant max-w-[54%] md:max-w-md text-right">
            Practical, evidence-based tools for youth workers in high-pressure environments. Select
            any goal to preview the lab method.
          </p>
        </div>

        <div className="grid grid-cols-5 divide-x divide-light-outline-variant border-y border-light-outline-variant">
          {PROJECT_GOALS.map((goal) => {
            const isSelected = goal.id === activeGoalId;
            return (
              <button
                key={goal.id}
                type="button"
                onClick={() => setActiveGoalId(goal.id)}
                aria-pressed={isSelected}
                className={`text-left py-3 px-2.5 flex flex-col gap-1.5 transition-colors duration-200 cursor-pointer ${
                  isSelected ? 'bg-white' : 'hover:bg-white/60'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <GoalIcon name={goal.iconName} />
                  <span
                    className={`font-mono text-[0.6875rem] font-bold ${
                      isSelected ? 'text-light-secondary' : 'text-light-outline'
                    }`}
                  >
                    {goal.number}
                  </span>
                </div>
                <p className="font-body text-[0.8125rem] leading-snug text-light-on-surface font-medium">
                  {goal.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Goal Lab Preview */}
        <div className="rounded-lg border border-light-outline-variant bg-white px-4 py-2.5 flex flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="font-label text-[0.6875rem] font-semibold uppercase tracking-wider text-light-secondary">
              Goal {selectedGoal.number} · Training Method
            </span>
            <p className="font-title text-sm font-bold text-light-on-surface leading-tight">
              {selectedGoal.methodPreview}
            </p>
          </div>
          <p className="font-body text-xs text-light-on-surface-variant text-right max-w-[48%] md:max-w-md leading-snug">
            <span className="font-semibold text-light-primary">Output: </span>
            {selectedGoal.deliverable}
          </p>
        </div>
      </div>
    </section>
  );
}
