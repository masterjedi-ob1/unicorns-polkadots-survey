import { LikertScale } from '../components/LikertScale.jsx';
import { ProgressBar } from '../components/ProgressBar.jsx';
import { QUESTIONS } from '../data/questions.js';

export function SurveyQuestion({ questionIndex, answers, onAnswer, onBack }) {
  const question = QUESTIONS[questionIndex];
  const totalQuestions = QUESTIONS.length;
  const currentValue = answers[question.id] || null;

  return (
    <div className="flex flex-col min-h-screen px-6 py-8">
      <ProgressBar current={questionIndex + 1} total={totalQuestions} />

      <div key={questionIndex} className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full animate-fade-slide-up">
        <p className="text-sm text-upd-muted mb-2 font-medium">
          On a scale of 1 to 7
        </p>
        <h2 className="text-xl font-bold text-upd-dark mb-8 font-heading leading-snug">
          {question.text}
        </h2>

        <LikertScale
          value={currentValue}
          onChange={(val) => onAnswer(question.id, val)}
          anchors={question.anchors}
        />
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          className="py-3 px-6 rounded-xl text-upd-muted font-medium
            hover:text-upd-dark transition-colors cursor-pointer"
        >
          Back
        </button>
        <div className="text-sm text-upd-muted self-center">
          {currentValue ? 'Tap next or select again' : 'Select a rating to continue'}
        </div>
      </div>
    </div>
  );
}
