import { BookOpen, Brain, Compass, Megaphone, Users } from 'lucide-react';
import { useState } from 'react';
import { PROJECT_GOALS } from '../../data/infopackData';
import type { GoalItem } from '../../types/infopack';

function GoalIcon({ name }: { name: GoalItem['iconName'] }) {
  const cls = 'h-5 w-5 text-light-secondary shrink-0';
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
      <div className="max-w-6xl mx-auto px-6 py-12 lg:py-16 flex flex-col gap-10">
        {/* Poster Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant pb-4 text-light-on-surface-variant">
          <span className="font-label text-xs tracking-widest uppercase">
            FIELD NOTES &nbsp;|&nbsp; CORE OBJECTIVES
          </span>
          <span className="font-label text-xs tracking-widest uppercase text-light-primary font-semibold">
            5 GOALS &nbsp;|&nbsp; PREVENTIVE CARE
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="poster-section-title text-light-primary uppercase text-balance">
            FIVE <span className="text-light-secondary">GOALS</span>
          </h2>
          <p className="font-body text-[15px] text-light-on-surface-variant max-w-md md:text-right">
            Practical, evidence-based tools for youth workers in high-pressure environments. Select
            any goal to preview the lab method.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-light-outline-variant border-y border-light-outline-variant">
          {PROJECT_GOALS.map((goal) => {
            const isSelected = goal.id === activeGoalId;
            return (
              <button
                key={goal.id}
                type="button"
                onClick={() => setActiveGoalId(goal.id)}
                aria-pressed={isSelected}
                className={`text-left py-5 px-4 flex flex-col gap-3 transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-white'
                    : 'hover:bg-white/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <GoalIcon name={goal.iconName} />
                  <span
                    className={`font-mono text-xs font-bold ${
                      isSelected ? 'text-light-secondary' : 'text-light-outline'
                    }`}
                  >
                    {goal.number}
                  </span>
                </div>
                <p className="font-body text-[15px] leading-6 text-light-on-surface font-medium">
                  {goal.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Goal Lab Preview */}
        <div className="rounded-xl border border-light-outline-variant bg-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-light-secondary">
              Goal {selectedGoal.number} · Training Method
            </span>
            <p className="font-title text-base font-bold text-light-on-surface">
              {selectedGoal.methodPreview}
            </p>
          </div>
          <p className="font-body text-sm text-light-on-surface-variant sm:text-right max-w-md">
            <span className="font-semibold text-light-primary">Output: </span>
            {selectedGoal.deliverable}
          </p>
        </div>
      </div>
    </section>
  );
}
