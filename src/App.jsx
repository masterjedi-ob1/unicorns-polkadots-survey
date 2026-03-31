import { useState, useCallback, useEffect, lazy, Suspense } from 'react';
import { QUESTIONS } from './data/questions.js';
import { submitSurvey, submitContact } from './utils/api.js';
import { LandingScreen } from './screens/LandingScreen.jsx';
import { GenderSelect } from './screens/GenderSelect.jsx';
import { SurveyQuestion } from './screens/SurveyQuestion.jsx';
import { FirstTimeQuestion } from './screens/FirstTimeQuestion.jsx';
import { CommentScreen } from './screens/CommentScreen.jsx';
import { ThankYouScreen } from './screens/ThankYouScreen.jsx';
import { ContactOptIn } from './screens/ContactOptIn.jsx';
import { ConfirmationScreen } from './screens/ConfirmationScreen.jsx';
import { PrintPage } from './screens/PrintPage.jsx';
import { ErrorBoundary } from './components/ErrorBoundary.jsx';

const AdminPage = lazy(() => import('./screens/AdminPage.jsx'));
const QRGeneratorPage = lazy(() => import('./screens/QRGeneratorPage.jsx'));

const SCREENS = {
  LANDING: 'landing',
  GENDER: 'gender',
  SURVEY: 'survey',
  FIRST_TIME: 'firstTime',
  COMMENT: 'comment',
  THANK_YOU: 'thankYou',
  OPT_IN: 'optIn',
  CONFIRMATION: 'confirmation',
};

const INITIAL_STATE = {
  screen: SCREENS.LANDING,
  gender: null,
  answers: {},
  questionIndex: 0,
  firstTime: null,
  comment: '',
  contactSubmitted: false,
  submitting: false,
};

function getQueryParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    name: params.get('workshop') || 'Art Therapy',
    date: params.get('date') || new Date().toISOString().split('T')[0],
  };
}

function App() {
  const [route, setRoute] = useState('survey');
  const [state, setState] = useState(INITIAL_STATE);
  const [workshopInfo] = useState(getQueryParams);

  useEffect(() => {
    const checkRoute = () => {
      const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      if (hash === 'print') setRoute('print');
      else if (hash === 'admin') setRoute('admin');
      else if (hash === 'qr') setRoute('qr');
      else setRoute('survey');
    };
    checkRoute();
    window.addEventListener('hashchange', checkRoute);
    return () => window.removeEventListener('hashchange', checkRoute);
  }, []);

  const go = useCallback((screen, updates = {}) => {
    setState((prev) => ({ ...prev, screen, ...updates }));
  }, []);

  const handleAnswer = useCallback((questionId, value) => {
    setState((prev) => {
      const newAnswers = { ...prev.answers, [questionId]: value };
      const isLastQuestion = prev.questionIndex === QUESTIONS.length - 1;

      if (isLastQuestion) {
        return { ...prev, answers: newAnswers, screen: SCREENS.FIRST_TIME };
      }

      return {
        ...prev,
        answers: newAnswers,
        questionIndex: prev.questionIndex + 1,
      };
    });
  }, []);

  const handleSurveyBack = useCallback(() => {
    setState((prev) => {
      if (prev.questionIndex === 0) {
        return { ...prev, screen: SCREENS.GENDER };
      }
      return { ...prev, questionIndex: prev.questionIndex - 1 };
    });
  }, []);

  const handleSubmitSurvey = useCallback(async (comment) => {
    setState((prev) => ({ ...prev, comment, submitting: true }));

    try {
      const payload = {
        timestamp: new Date().toISOString(),
        workshopName: workshopInfo.name,
        workshopDate: workshopInfo.date,
        gender: state.gender,
        firstTime: state.firstTime === 'Yes',
        ...Object.fromEntries(
          QUESTIONS.map((q) => [`q${q.id}`, state.answers[q.id] || null]),
        ),
        improvement: comment,
      };
      console.log('[UPD] Submitting survey payload:', payload);
      await submitSurvey(payload);
      console.log('[UPD] Survey submitted successfully');
    } catch (err) {
      console.error('[UPD] Survey submission error:', err);
    }

    go(SCREENS.THANK_YOU, { submitting: false });
  }, [state.gender, state.firstTime, state.answers, workshopInfo, go]);

  const handleContactSubmit = useCallback(async (contactData) => {
    setState((prev) => ({ ...prev, submitting: true }));

    try {
      await submitContact({
        timestamp: new Date().toISOString(),
        workshopName: workshopInfo.name,
        workshopDate: workshopInfo.date,
        firstName: contactData.name,
        email: contactData.email,
        phone: contactData.phone,
        textUpdates: contactData.mailingList,
        videoTestimonial: contactData.videoTestimonial,
      });
    } catch {
      // Contact data queued locally by api.js
    }

    go(SCREENS.CONFIRMATION, { contactSubmitted: true, submitting: false });
  }, [workshopInfo, go]);

  const reset = useCallback(() => {
    setState(INITIAL_STATE);
  }, []);

  if (route === 'print') return <PrintPage />;
  if (route === 'admin') return (
    <ErrorBoundary fallbackMessage="Dashboard failed to load. Check the console for errors.">
      <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="w-10 h-10 border-4 border-upd-purple border-t-transparent rounded-full animate-spin" /></div>}>
        <AdminPage />
      </Suspense>
    </ErrorBoundary>
  );
  if (route === 'qr') return (
    <ErrorBoundary fallbackMessage="QR generator failed to load. Check the console for errors.">
      <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="w-10 h-10 border-4 border-upd-purple border-t-transparent rounded-full animate-spin" /></div>}>
        <QRGeneratorPage />
      </Suspense>
    </ErrorBoundary>
  );

  switch (state.screen) {
    case SCREENS.LANDING:
      return <LandingScreen onStart={() => go(SCREENS.GENDER)} />;

    case SCREENS.GENDER:
      return (
        <GenderSelect
          value={state.gender}
          onSelect={(g) => go(SCREENS.SURVEY, { gender: g, questionIndex: 0 })}
        />
      );

    case SCREENS.SURVEY:
      return (
        <SurveyQuestion
          questionIndex={state.questionIndex}
          answers={state.answers}
          onAnswer={handleAnswer}
          onBack={handleSurveyBack}
        />
      );

    case SCREENS.FIRST_TIME:
      return (
        <FirstTimeQuestion
          value={state.firstTime}
          onSelect={(ft) => go(SCREENS.COMMENT, { firstTime: ft })}
        />
      );

    case SCREENS.COMMENT:
      return (
        <CommentScreen
          value={state.comment}
          onSubmit={handleSubmitSurvey}
          onBack={() => go(SCREENS.FIRST_TIME)}
        />
      );

    case SCREENS.THANK_YOU:
      return (
        <ThankYouScreen
          onOptIn={() => go(SCREENS.OPT_IN)}
          onFinish={() => go(SCREENS.CONFIRMATION)}
        />
      );

    case SCREENS.OPT_IN:
      return (
        <ContactOptIn
          onSubmit={handleContactSubmit}
          onSkip={() => go(SCREENS.CONFIRMATION)}
        />
      );

    case SCREENS.CONFIRMATION:
      return (
        <ConfirmationScreen
          contactSubmitted={state.contactSubmitted}
          onDone={reset}
        />
      );

    default:
      return <LandingScreen onStart={() => go(SCREENS.GENDER)} />;
  }
}

export default App;
