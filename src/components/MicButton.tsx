import { useEffect, useRef, useState } from 'react';

// Web Speech API chưa có trong lib.dom của TypeScript — khai báo tối thiểu.
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult:
    | ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void)
    | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechCtor(): SpeechRecognitionCtor | undefined {
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition ?? w.webkitSpeechRecognition) as
    | SpeechRecognitionCtor
    | undefined;
}

export const speechSupported =
  typeof window !== 'undefined' && Boolean(getSpeechCtor());

/**
 * Nút micro nhận diện giọng nói tiếng Việt, đổ văn bản vào onText.
 * Tự ẩn khi trình duyệt không hỗ trợ Web Speech API.
 */
export default function MicButton({ onText }: { onText: (text: string) => void }) {
  const [listening, setListening] = useState(false);
  const recRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => () => recRef.current?.abort(), []);

  if (!speechSupported) return null;

  const toggle = () => {
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const Ctor = getSpeechCtor();
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = 'vi-VN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.continuous = false;
    rec.onresult = (e) => {
      const transcript = e.results[0]?.[0]?.transcript?.trim();
      if (transcript) onText(transcript);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={listening ? 'Dừng ghi âm' : 'Nhập bằng giọng nói'}
      className={`absolute inset-y-0 right-1 my-auto flex h-8 w-8 items-center justify-center rounded-full text-base ${
        listening ? 'animate-pulse bg-red-100' : 'active:bg-accent-100'
      }`}
    >
      🎤
    </button>
  );
}
