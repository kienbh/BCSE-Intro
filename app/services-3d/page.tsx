import type { Metadata } from 'next';
import Galaxy3D from '@/components/services/Galaxy3D';
import Services3DHeader from './Header';

export const metadata: Metadata = { title: 'Dịch vụ 3D — BCSE VJU' };

export default function Services3DPage() {
  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="container-max">
          <Services3DHeader />
          <Galaxy3D />
        </div>
      </section>
    </div>
  );
}
