import { useState } from 'react';
import { Award, RotateCcw, User, X } from 'lucide-react';
import type { StudentProfile } from '../hooks/useLearningStore';

interface ProfileModalProps {
  open: boolean;
  profile: StudentProfile;
  completedTopicsCount: number;
  totalTopicsCount: number;
  practicedPyqCount: number;
  totalPyqCount: number;
  bookmarksCount: number;
  onSave: (profile: StudentProfile) => void;
  onResetAll: () => void;
  onClose: () => void;
}

export function ProfileModal({
  open,
  profile,
  completedTopicsCount,
  totalTopicsCount,
  practicedPyqCount,
  totalPyqCount,
  bookmarksCount,
  onSave,
  onResetAll,
  onClose,
}: ProfileModalProps) {
  const [name, setName] = useState(profile.name);
  const [semester, setSemester] = useState(profile.semester);
  const [university, setUniversity] = useState(profile.university);
  const [examGoal, setExamGoal] = useState(profile.examGoal);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: name.trim() || 'VII-Sem CSE Scholar',
      semester: semester.trim() || 'VII Semester · B.Tech CSE',
      university: university.trim() || 'RGPV Bhopal',
      examGoal: examGoal.trim() || 'Master CS701, CS702(D) & CS703(A)',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Student profile"
    >
      <div
        className="w-full max-w-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-white flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-headline text-base font-bold text-light-on-surface">
                Student Profile &amp; Preferences
              </h2>
              <p className="text-xs text-light-on-surface-variant">
                Saved automatically to browser localStorage
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile modal"
            className="p-1.5 rounded-lg hover:bg-light-surface-container text-light-on-surface-variant cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          {/* Live Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3 text-center">
              <div className="font-headline text-lg font-bold text-light-primary tabular-nums">
                {completedTopicsCount}/{totalTopicsCount}
              </div>
              <div className="text-[11px] text-light-on-surface-variant">Topics Done</div>
            </div>
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3 text-center">
              <div className="font-headline text-lg font-bold text-light-secondary tabular-nums">
                {practicedPyqCount}/{totalPyqCount}
              </div>
              <div className="text-[11px] text-light-on-surface-variant">PYQs Practiced</div>
            </div>
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3 text-center">
              <div className="font-headline text-lg font-bold text-success tabular-nums">
                {bookmarksCount}
              </div>
              <div className="text-[11px] text-light-on-surface-variant">Bookmarks</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <label className="flex flex-col gap-1 text-xs font-semibold text-light-on-surface-variant">
              Student Name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs font-semibold text-light-on-surface-variant">
                Semester &amp; Branch
                <input
                  type="text"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs font-semibold text-light-on-surface-variant">
                University
                <input
                  type="text"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </label>
            </div>
            <label className="flex flex-col gap-1 text-xs font-semibold text-light-on-surface-variant">
              Target Exam Goal
              <input
                type="text"
                value={examGoal}
                onChange={(e) => setExamGoal(e.target.value)}
                className="px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-light-outline-variant">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-light-error hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset all saved progress
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetAll();
                      setConfirmReset(false);
                    }}
                    className="px-2.5 py-1 rounded bg-light-error text-white text-xs font-semibold cursor-pointer"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="text-xs text-light-on-surface-variant hover:underline cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Award className="w-4 h-4" />
                Save Profile
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
