import { useCallback, useEffect, useRef, useState } from 'react';
import { AchievementsView } from './components/AchievementsView';
import { AmbientCanvas } from './components/AmbientCanvas';
import { AssistantView } from './components/AssistantView';
import { ChallengeArenaView } from './components/ChallengeArenaView';
import { Dashboard } from './components/Dashboard';
import { ExperimentWorkspace } from './components/ExperimentWorkspace';
import { Explorer3DView } from './components/Explorer3DView';
import { FlashcardsView } from './components/FlashcardsView';
import { LabView } from './components/LabView';
import { LibraryView } from './components/LibraryView';
import { MoreView } from './components/MoreView';
import { BottomNavBar, TopNavbar } from './components/Navbar';
import { ProgressModal } from './components/ProgressModal';
import { ProgressTrackerView } from './components/ProgressTrackerView';
import { VirtualLabView } from './components/VirtualLabView';
import { ALL_EXPERIMENTS, findExperimentById } from './data';
import type {
  ChallengeResult,
  ExperimentData,
  FlashcardItem,
  MoreSubView,
  NavRoute,
  SubjectId,
  UserProgressState,
} from './types/lab';
import {
  appendActivity,
  clearAllProgress,
  getExperimentProgress,
  incrementVirtualLabSession,
  loadProgress,
  record3DModelExplored,
  recordAssistantQuestion,
  recordChallengeResult,
  recordFormulaCopied,
  setLastRoute,
  toggleFlashcardMastered,
  updateExperimentProgress,
} from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<UserProgressState>(() => loadProgress());
  const [route, setRoute] = useState<NavRoute>('home');
  const [moreSubView, setMoreSubView] = useState<MoreSubView>('hub');
  const [activeExperiment, setActiveExperiment] = useState<ExperimentData | null>(null);
  const [progressOpen, setProgressOpen] = useState(false);

  const [isTransitioning, setIsTransitioning] = useState(false);
  const transTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (transTimerRef.current !== null) window.clearTimeout(transTimerRef.current);
    };
  }, []);

  const triggerTransition = useCallback(() => {
    setIsTransitioning(true);
    if (transTimerRef.current !== null) window.clearTimeout(transTimerRef.current);
    transTimerRef.current = window.setTimeout(() => setIsTransitioning(false), 180);
  }, []);

  const navigate = useCallback(
    (nextRoute: NavRoute) => {
      triggerTransition();
      setActiveExperiment(null);
      setRoute(nextRoute);
      if (nextRoute === 'more') {
        setMoreSubView('hub');
      }
      setProgress((prev) => setLastRoute(prev, nextRoute));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [triggerTransition]
  );

  const openMoreSubView = useCallback(
    (sub: MoreSubView) => {
      triggerTransition();
      setActiveExperiment(null);
      setRoute('more');
      setMoreSubView(sub);
      if (sub === 'virtual-lab') {
        setProgress((prev) =>
          incrementVirtualLabSession(prev, 'chemistry', 'Chemistry Virtual Lab: Reagent Mixing Bench')
        );
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [triggerTransition]
  );

  const openExperiment = useCallback(
    (exp: ExperimentData) => {
      triggerTransition();
      setRoute(exp.subject);
      setActiveExperiment(exp);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [triggerTransition]
  );

  const handleToggleStep = useCallback((experimentId: string, stepIndex: number) => {
    setProgress((prev) =>
      updateExperimentProgress(prev, experimentId, (ep) => {
        const exists = ep.checkedSteps.includes(stepIndex);
        return {
          ...ep,
          checkedSteps: exists
            ? ep.checkedSteps.filter((i) => i !== stepIndex)
            : [...ep.checkedSteps, stepIndex],
        };
      })
    );
  }, []);

  const handleLogObservation = useCallback((experimentId: string, text: string) => {
    setProgress((prev) =>
      updateExperimentProgress(prev, experimentId, (ep) => {
        if (ep.liveObservations[0] === text) return ep;
        return {
          ...ep,
          liveObservations: [text, ...ep.liveObservations].slice(0, 6),
        };
      })
    );
  }, []);

  const handleQuizComplete = useCallback((experimentId: string, score: number, total: number) => {
    const exp = findExperimentById(experimentId);
    setProgress((prev) => {
      const updated = updateExperimentProgress(prev, experimentId, (ep) => ({
        ...ep,
        completed: true,
        completedAt: new Date().toISOString(),
        quizScore: score,
        quizTotal: total,
        bestQuizScore: Math.max(ep.bestQuizScore ?? 0, score),
        quizAttempts: (ep.quizAttempts ?? 0) + 1,
      }));
      return appendActivity(updated, {
        title: `Completed quiz: ${exp?.chapterTitle ?? experimentId}`,
        detail: `Scored ${score}/${total}`,
        subject: exp?.subject ?? 'general',
        kind: 'quiz',
      });
    });
  }, []);

  const handleMarkComplete = useCallback((experimentId: string) => {
    const exp = findExperimentById(experimentId);
    setProgress((prev) => {
      const updated = updateExperimentProgress(prev, experimentId, (ep) => ({
        ...ep,
        completed: true,
        completedAt: new Date().toISOString(),
      }));
      return appendActivity(updated, {
        title: `Completed practical: ${exp?.chapterTitle ?? experimentId}`,
        detail: exp?.title,
        subject: exp?.subject ?? 'general',
        kind: 'experiment',
      });
    });
  }, []);

  const handleLogVirtualLabSession = useCallback((subject: SubjectId, title: string) => {
    setProgress((prev) => incrementVirtualLabSession(prev, subject, title));
  }, []);

  const handleToggleFlashcard = useCallback((card: FlashcardItem) => {
    setProgress((prev) => toggleFlashcardMastered(prev, card.id, card.front, card.subject));
  }, []);

  const handleSaveChallengeResult = useCallback(
    (result: Omit<ChallengeResult, 'id' | 'completedAt'>) => {
      setProgress((prev) => recordChallengeResult(prev, result));
    },
    []
  );

  const handleModelExplored = useCallback(
    (modelId: string, modelName: string, subject: SubjectId) => {
      setProgress((prev) => record3DModelExplored(prev, modelId, modelName, subject));
    },
    []
  );

  const handleAssistantQuestion = useCallback(() => {
    setProgress((prev) => recordAssistantQuestion(prev));
  }, []);

  const handleFormulaCopied = useCallback((title: string) => {
    setProgress((prev) => recordFormulaCopied(prev, title));
  }, []);

  const handleResetProgress = useCallback(() => {
    const fresh = clearAllProgress();
    setProgress(fresh);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && progressOpen) {
        setProgressOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [progressOpen]);

  const completedCount = ALL_EXPERIMENTS.filter(
    (e) => getExperimentProgress(progress, e.id).completed
  ).length;

  const renderMain = () => {
    if (activeExperiment) {
      return (
        <ExperimentWorkspace
          key={activeExperiment.id}
          experiment={activeExperiment}
          progress={getExperimentProgress(progress, activeExperiment.id)}
          onBack={() => setActiveExperiment(null)}
          onToggleStep={(idx) => handleToggleStep(activeExperiment.id, idx)}
          onLogObservation={(txt) => handleLogObservation(activeExperiment.id, txt)}
          onQuizComplete={(score, total) =>
            handleQuizComplete(activeExperiment.id, score, total)
          }
          onMarkComplete={() => handleMarkComplete(activeExperiment.id)}
        />
      );
    }

    if (route === 'home') {
      return (
        <Dashboard
          progress={progress}
          onEnterLab={(subject) => navigate(subject)}
          onOpenProgress={() => openMoreSubView('progress')}
        />
      );
    }

    if (route === 'more') {
      if (moreSubView === 'progress') {
        return (
          <ProgressTrackerView
            progress={progress}
            onBack={() => setMoreSubView('hub')}
            onSelectExperiment={openExperiment}
            onOpenFlashcards={() => openMoreSubView('flashcards')}
            onResetProgress={handleResetProgress}
          />
        );
      }
      if (moreSubView === 'virtual-lab') {
        return (
          <VirtualLabView
            onBack={() => setMoreSubView('hub')}
            onLogSession={handleLogVirtualLabSession}
          />
        );
      }
      if (moreSubView === 'flashcards') {
        return (
          <FlashcardsView
            masteredIds={progress.masteredFlashcards}
            onToggleMastered={handleToggleFlashcard}
            onBack={() => setMoreSubView('hub')}
          />
        );
      }
      if (moreSubView === 'assistant') {
        return (
          <AssistantView
            onBack={() => setMoreSubView('hub')}
            onQuestionAsked={handleAssistantQuestion}
          />
        );
      }
      if (moreSubView === 'arena') {
        return (
          <ChallengeArenaView
            pastResults={progress.challengeResults ?? []}
            onBack={() => setMoreSubView('hub')}
            onSaveResult={handleSaveChallengeResult}
          />
        );
      }
      if (moreSubView === 'explorer3d') {
        return (
          <Explorer3DView
            onBack={() => setMoreSubView('hub')}
            onModelExplored={handleModelExplored}
          />
        );
      }
      if (moreSubView === 'library') {
        return (
          <LibraryView
            onBack={() => setMoreSubView('hub')}
            onFormulaCopied={handleFormulaCopied}
          />
        );
      }
      if (moreSubView === 'achievements') {
        return (
          <AchievementsView
            progress={progress}
            onBack={() => setMoreSubView('hub')}
          />
        );
      }
      return <MoreView progress={progress} onOpenSubView={openMoreSubView} />;
    }

    return (
      <LabView
        subject={route}
        progress={progress}
        onBackHome={() => navigate('home')}
        onSelectExperiment={openExperiment}
      />
    );
  };

  return (
    <div className="sv-lab-ambient relative min-h-screen overflow-x-clip">
      <AmbientCanvas />

      <div className="relative z-10 flex min-h-screen flex-col">
        <TopNavbar
          activeRoute={route}
          completedCount={completedCount}
          totalCount={ALL_EXPERIMENTS.length}
          onNavigate={navigate}
          onOpenProgress={() => setProgressOpen(true)}
        />

        <main
          className={`flex-1 transition-opacity duration-200 ${
            isTransitioning ? 'opacity-65' : 'opacity-100'
          }`}
        >
          {renderMain()}
        </main>

        <BottomNavBar activeRoute={route} onNavigate={navigate} />
      </div>

      <ProgressModal
        open={progressOpen}
        progress={progress}
        onClose={() => setProgressOpen(false)}
        onSelectExperiment={openExperiment}
        onResetProgress={handleResetProgress}
      />
    </div>
  );
}
