import { useState } from 'react';
import { useApp } from '../context/AppContext';
import MicButton, { speechSupported } from '../components/MicButton';

export default function EveningRitual() {
  const { currentDayNumber, days, saveEveningText, completeEvening, setScreen } =
    useApp();
  const record = days.get(currentDayNumber);
  const [text, setText] = useState(() => record?.evening.text ?? '');
  const alreadyDone = Boolean(record?.evening.completedAt);

  const handleComplete = () => {
    saveEveningText(currentDayNumber, text);
    completeEvening(currentDayNumber);
    setScreen('home');
  };

  const applySpeech = (spoken: string) => {
    const merged = text.trimEnd() ? `${text.trimEnd()} ${spoken}` : spoken;
    setText(merged);
    saveEveningText(currentDayNumber, merged);
  };

  return (
    <div className="flex min-h-screen flex-col px-5 pb-10 pt-6">
      <header>
        <button
          type="button"
          onClick={() => setScreen('home')}
          className="mb-3 text-base font-medium text-accent-700"
        >
          ← Trang chủ
        </button>
        <h1 className="text-xl font-bold text-stone-800">
          🌙 Viên đá phép màu
        </h1>
        <p className="mt-2 text-base leading-relaxed text-stone-600">
          Trước khi ngủ, hãy cầm "viên đá" trong tâm trí và nhớ lại ngày hôm nay.
        </p>
      </header>

      <div className="mt-8 flex justify-center">
        <MagicStone />
      </div>

      <label className="mt-8 block">
        <span className="text-lg font-semibold text-stone-800">
          Điều tuyệt vời nhất hôm nay là gì?
        </span>
        <span className="relative mt-3 block">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={() => saveEveningText(currentDayNumber, text)}
            rows={5}
            placeholder="Viết về khoảnh khắc đẹp nhất trong ngày của bạn..."
            className="w-full rounded-2xl border border-stone-200 bg-white py-3 pl-4 pr-12 text-base leading-relaxed text-stone-800 shadow-sm focus:border-accent-500 focus:outline-none"
          />
          <MicButton onText={applySpeech} />
        </span>
        {speechSupported && (
          <span className="mt-1 block text-xs text-stone-400">
            🎤 Giọng nói được nhận diện qua dịch vụ của trình duyệt.
          </span>
        )}
      </label>

      <div className="mt-auto pt-6">
        <button
          type="button"
          onClick={handleComplete}
          disabled={text.trim() === '' || alreadyDone}
          className="w-full rounded-xl bg-accent-600 py-3.5 text-base font-semibold text-white shadow-sm active:bg-accent-700 disabled:opacity-40"
        >
          {alreadyDone ? '✓ Đã hoàn thành' : 'Hoàn thành nghi thức tối'}
        </button>
      </div>
    </div>
  );
}

function MagicStone() {
  return (
    <svg width="160" height="130" viewBox="0 0 160 130" aria-hidden="true">
      <defs>
        <radialGradient id="stone" cx="40%" cy="35%" r="80%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </radialGradient>
      </defs>
      <ellipse cx="80" cy="72" rx="62" ry="46" fill="url(#stone)" />
      <ellipse cx="62" cy="55" rx="18" ry="10" fill="#fffbeb" opacity="0.45" />
      <g fill="#fcd34d">
        <path d="M24 22l2.6 6.4L33 31l-6.4 2.6L24 40l-2.6-6.4L15 31l6.4-2.6z" />
        <path d="M132 14l2 4.8 4.8 2-4.8 2-2 4.8-2-4.8-4.8-2 4.8-2z" />
        <path d="M142 58l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" />
      </g>
    </svg>
  );
}
