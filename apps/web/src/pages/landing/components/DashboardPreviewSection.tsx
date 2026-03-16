import { SectionWrapper } from './SectionWrapper';
import { MockDashboard } from './MockDashboard';

export function DashboardPreviewSection() {
  return (
    <SectionWrapper id="preview" className="relative py-14 sm:py-20 lg:py-28 overflow-hidden">
      {/* Radial spotlight behind dashboard */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[900px] h-[400px] sm:h-[600px] bg-gradient-to-b from-primary/8 via-primary/4 to-transparent rounded-full blur-3xl" />

      {/* Ambient side glows */}
      <div className="absolute top-0 left-0 w-40 sm:w-[300px] h-60 sm:h-[400px] bg-gradient-to-br from-orange-400/5 to-transparent blur-3xl" />
      <div className="absolute bottom-0 right-0 w-40 sm:w-[300px] h-60 sm:h-[400px] bg-gradient-to-tl from-primary/8 to-transparent blur-3xl" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="inline-block px-3 sm:px-4 py-1 bg-primary/10 text-primary text-[10px] sm:text-xs font-semibold rounded-full mb-3 sm:mb-4 uppercase tracking-wider">Dashboard</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-accent">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">dashboard</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-muted text-sm sm:text-lg">
            Barcha ma'lumotlar bir joyda — qulay, tez va chiroyli interfeys.
          </p>
        </div>
        <MockDashboard />
      </div>
    </SectionWrapper>
  );
}
