import { TOTAL_DAYS, programDay, useApp } from '../context/AppContext';
import { isDayComplete } from '../lib/db';

export default function HomeScreen() {
  const { currentDayNumber, journeyFinished, days, streak, streakInfo, setScreen } =
    useApp();
  const program = programDay(currentDayNumber);
  const record = days.get(currentDayNumber);
  const morningDone = Boolean(record?.morning.completedAt);
  const eveningDone = Boolean(record?.evening.completedAt);
  const dayDone = isDayComplete(record);

  const yesterday = currentDayNumber - 1;
  const graceUsedYesterday = streakInfo.graceDays.includes(yesterday);
  const resetYesterday = streakInfo.resetDays.includes(yesterday);

  return (
    <div className="px-5 pb-28 pt-8">
      <header className="mb-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-accent-700">
            Ngày {currentDayNumber}/{TOTAL_DAYS}
          </p>
          <span className="rounded-full bg-accent-100 px-3 py-1 text-sm font-semibold text-accent-800">
            🔥 {streak} ngày
          </span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-stone-800">{program.title}</h1>
        <p className="mt-2 text-base leading-relaxed text-stone-600">
          {program.description}
        </p>
      </header>

      {graceUsedYesterday && !journeyFinished && (
        <div className="mb-6 rounded-2xl border border-accent-200 bg-accent-100 p-4 text-sm leading-relaxed text-accent-800">
          🕊️ Hôm qua bạn đã dùng <strong>ngày ân hạn</strong> — chuỗi 🔥 {streak}{' '}
          ngày vẫn được giữ. Hoàn thành hôm nay để không bỏ lỡ 2 ngày liên tiếp
          nhé!
        </div>
      )}

      {resetYesterday && !journeyFinished && (
        <div className="mb-6 rounded-2xl border border-stone-200 bg-white p-4 text-sm leading-relaxed text-stone-600">
          🌱 Chuỗi của bạn đã bắt đầu lại. Không sao cả — điều quan trọng là hôm
          nay bạn quay lại. Bắt đầu từ hôm nay nhé!
        </div>
      )}

      {journeyFinished && (
        <div className="mb-6 rounded-2xl bg-accent-600 p-5 text-white shadow-sm">
          <p className="text-lg font-bold">🎉 Bạn đã hoàn tất hành trình 28 ngày!</p>
          <p className="mt-1 text-sm text-accent-100">
            Hãy mở Nhật ký để đọc lại tất cả những điều bạn đã biết ơn.
          </p>
        </div>
      )}

      {dayDone && !journeyFinished && (
        <div className="mb-6 rounded-2xl bg-accent-600 p-4 text-center text-white shadow-sm">
          <p className="font-semibold">✓ Hoàn thành hôm nay — hẹn gặp lại ngày mai!</p>
        </div>
      )}

      <div className="space-y-4">
        <RitualCard
          icon="🌅"
          title="Nghi thức sáng"
          subtitle="Viết 10 điều bạn biết ơn"
          done={morningDone}
          disabled={journeyFinished}
          onStart={() => setScreen('morning')}
        />
        <RitualCard
          icon="🌙"
          title="Nghi thức tối"
          subtitle="Điều tuyệt vời nhất hôm nay"
          done={eveningDone}
          disabled={journeyFinished}
          onStart={() => setScreen('evening')}
        />
      </div>
    </div>
  );
}

function RitualCard(props: {
  icon: string;
  title: string;
  subtitle: string;
  done: boolean;
  disabled: boolean;
  onStart: () => void;
}) {
  const { icon, title, subtitle, done, disabled, onStart } = props;
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-lg font-semibold text-stone-800">
            {icon} {title}
          </p>
          <p className="mt-1 text-sm text-stone-500">{subtitle}</p>
        </div>
        {done && (
          <span className="rounded-full bg-accent-100 px-2.5 py-1 text-sm font-bold text-accent-700">
            ✓ Xong
          </span>
        )}
      </div>
      <button
        type="button"
        onClick={onStart}
        disabled={disabled}
        className={
          done
            ? 'mt-4 w-full rounded-xl border border-accent-300 py-3 text-base font-semibold text-accent-700 active:bg-accent-100 disabled:opacity-40'
            : 'mt-4 w-full rounded-xl bg-accent-600 py-3 text-base font-semibold text-white active:bg-accent-700 disabled:opacity-40'
        }
      >
        {done ? 'Xem lại' : 'Bắt đầu'}
      </button>
    </div>
  );
}
