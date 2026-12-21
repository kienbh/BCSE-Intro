import { getIcon } from '@/lib/utils';

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
  icon: string;
}

/**
 * Số liệu hiển thị GIÁ TRỊ THẬT ngay từ HTML tĩnh (SSR/no-JS/ảnh xem trước đều đúng).
 * Trước 12/2026 bộ đếm chạy từ 0 khi cuộn tới → chưa cuộn/không JS thấy "0".
 * Hiệu ứng chỉ là fade nhẹ (motion-safe), tắt khi người dùng bật prefers-reduced-motion.
 */
export default function StatCounter({ value, suffix = '', label, icon }: StatCounterProps) {
  const Icon = getIcon(icon);
  return (
    <div className="text-center motion-safe:animate-fade-in">
      <div className="hidden sm:inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-500/20 mb-4">
        <Icon className="w-7 h-7 text-sky-400" aria-hidden="true" />
      </div>
      <div className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold tabular-nums text-sky-400 mb-1">
        {value}
        {suffix}
      </div>
      <div className="text-sm text-ink-4 leading-snug">{label}</div>
    </div>
  );
}
