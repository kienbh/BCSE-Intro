'use client';

import HeroSection from '@/components/home/HeroSection';
import StudentHub from '@/components/home/StudentHub';
import PhilosophySection from '@/components/home/PhilosophySection';
import HighlightsSection from '@/components/home/HighlightsSection';
import SpecializationsSection from '@/components/home/SpecializationsSection';
import CurriculumPreview from '@/components/home/CurriculumPreview';
import FacilitiesPreview from '@/components/home/FacilitiesPreview';
import ResearchPreview from '@/components/home/ResearchPreview';
import FacultyPreview from '@/components/home/FacultyPreview';
import StudentProjectsSection from '@/components/home/StudentProjectsSection';
import CareerOpportunitiesSection from '@/components/home/CareerOpportunitiesSection';
import CTASection from '@/components/home/CTASection';
import MobileFold from '@/components/shared/MobileFold';
import { useLang } from '@/lib/i18n';

type L = { vi: string; en: string; ja: string };
const S: Record<string, L> = {
  intro: { vi: 'Tìm hiểu chương trình', en: 'Explore the program', ja: 'プログラムを知る' },
  introSub: { vi: 'Chạm từng mục để xem chi tiết.', en: 'Tap a topic to expand.', ja: '項目をタップして詳細を表示。' },
  philosophy: { vi: 'Khai phóng · Bền vững · Liên ngành', en: 'Liberal · Sustainable · Interdisciplinary', ja: 'リベラル・持続可能・学際' },
  spec: { vi: 'Tự chọn hướng đi theo thế mạnh', en: 'Choose the path that fits you', ja: '強みに合わせて選択' },
  curriculum: { vi: '152 TC (≤ K2025) · 135 TC (từ K2026)', en: '152 cr (≤ 2025) · 135 cr (2026+)', ja: '152 単位(〜2025)・135 単位(2026〜)' },
  facilities: { vi: 'Phòng lab do JICA tài trợ', en: 'Labs funded by JICA', ja: 'JICA 支援のラボ' },
  research: { vi: 'NCKH từ năm nhất · 3 lab λ Δ Υ', en: 'Research from year 1 · 3 labs', ja: '1 年次から研究・3 研究室' },
  faculty: { vi: 'Tiến sĩ từ các nước phát triển', en: 'PhDs from developed countries', ja: '先進国の博士号教員' },
  projects: { vi: 'Sản phẩm thật của sinh viên', en: 'Real student work', ja: '学生の実作品' },
  careers: { vi: 'Hướng nghề tích hợp công nghệ', en: 'Integrated-technology careers', ja: '技術統合のキャリア' },
};

/**
 * Trang chủ (12/2026): Hero (2 CTA) → "Cho SV đang học" (StudentHub) → số liệu →
 * "Tìm hiểu chương trình" (mobile: accordion thu gọn; desktop: đầy đủ như cũ) → CTA tuyển sinh.
 * Khối ServicesPortal cũ (mục 9/12) được thay bằng StudentHub ngay sau hero.
 */
export default function Home() {
  const { t, lang } = useLang();
  const s = (k: string) => S[k][lang];
  return (
    <>
      <HeroSection />
      <StudentHub />
      <HighlightsSection />
      <section id="gioi-thieu" aria-labelledby="gioi-thieu-h" className="scroll-mt-20">
        <div className="sm:hidden px-4 pt-8 pb-3">
          <h2 id="gioi-thieu-h" className="text-2xl font-serif font-semibold text-ink">{s('intro')}</h2>
          <p className="mt-1 text-base text-ink-4">{s('introSub')}</p>
        </div>
        <MobileFold id="fold-philosophy" title={t('philosophy.title')} summary={s('philosophy')}>
          <PhilosophySection />
        </MobileFold>
        <MobileFold id="fold-spec" title={t('specializations.title')} summary={s('spec')}>
          <SpecializationsSection />
        </MobileFold>
        <MobileFold id="fold-curriculum" title={t('section.curriculum')} summary={s('curriculum')}>
          <CurriculumPreview />
        </MobileFold>
        <MobileFold id="fold-facilities" title={t('section.facilities')} summary={s('facilities')}>
          <FacilitiesPreview />
        </MobileFold>
        <MobileFold id="fold-research" title={t('section.research')} summary={s('research')}>
          <ResearchPreview />
        </MobileFold>
        <MobileFold id="fold-faculty" title={t('section.faculty')} summary={s('faculty')}>
          <FacultyPreview />
        </MobileFold>
        <MobileFold id="fold-projects" title={t('section.projects')} summary={s('projects')}>
          <StudentProjectsSection />
        </MobileFold>
        <MobileFold id="fold-careers" title={t('careers.title')} summary={s('careers')}>
          <CareerOpportunitiesSection />
        </MobileFold>
      </section>
      <CTASection />
    </>
  );
}
