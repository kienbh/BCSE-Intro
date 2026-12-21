import type { ReactNode } from 'react';
import PreviewFrame from './PreviewFrame';
import './preview.css';

export const metadata = {
  title: 'SV08 — Bản thử giao diện 04',
  robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }: { children: ReactNode }) {
  return <PreviewFrame>{children}</PreviewFrame>;
}
