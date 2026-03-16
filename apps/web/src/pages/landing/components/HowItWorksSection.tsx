import { SectionWrapper } from './SectionWrapper';

const steps = [
  {
    num: '01',
    title: "Ro'yxatdan o'ting",
    desc: "Platformaga ro'yxatdan o'ting va sartaroshxonangiz profilini yarating.",
  },
  {
    num: '02',
    title: 'Sozlang',
    desc: "Xizmatlar, narxlar, sartaroshlar va ish grafikini kiriting.",
  },
  {
    num: '03',
    title: 'Botni ulang',
    desc: "Mijozlaringizga bot linkini yuboring — ular band qilishni boshlashsin.",
  },
  {
    num: '04',
    title: 'Boshqaring',
    desc: "Dashboard orqali bandliklarni kuzating, to'lovlarni tasdiqlang.",
  },
];

export function HowItWorksSection() {
  return (
    <SectionWrapper id="how-it-works" className="relative py-14 sm:py-20 lg:py-28 overflow-hidden">
      {/* Diagonal gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-surface-light/80 via-background to-primary/5" />

      {/* Decorative elements — hidden on mobile */}
      <div className="hidden sm:block absolute top-20 right-[10%] w-32 h-32 border border-primary/8 rounded-3xl rotate-12" />
      <div className="hidden sm:block absolute bottom-16 left-[8%] w-24 h-24 border border-primary/10 rounded-full" />
      <div className="hidden sm:block absolute top-1/2 right-[5%] w-3 h-3 bg-primary/20 rounded-full" />
      <div className="hidden sm:block absolute top-[30%] left-[15%] w-2 h-2 bg-primary/15 rounded-full" />

      {/* Top divider line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-surface-lighter to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <span className="inline-block px-3 sm:px-4 py-1 bg-primary/10 text-primary text-[10px] sm:text-xs font-semibold rounded-full mb-3 sm:mb-4 uppercase tracking-wider">4 qadam</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-accent">
            Qanday <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">ishlaydi?</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-muted text-sm sm:text-lg">
            4 oddiy qadamda sartaroshxonangizni onlayn boshqarishni boshlang.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {steps.map((step, i) => (
            <div key={step.num} className="relative text-center group" style={{ transitionDelay: `${i * 100}ms` }}>
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-primary/30 to-transparent" />
              )}
              <div className="relative inline-flex items-center justify-center w-12 sm:w-16 h-12 sm:h-16 rounded-xl sm:rounded-2xl mb-3 sm:mb-5 bg-gradient-to-br from-primary/15 to-primary/5 group-hover:from-primary/25 group-hover:to-primary/10 transition-colors">
                <span className="text-base sm:text-xl font-bold text-primary">{step.num}</span>
                {/* Ring on hover */}
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl border-2 border-primary/0 group-hover:border-primary/20 transition-colors scale-110" />
              </div>
              <h3 className="text-sm sm:text-lg font-semibold text-accent mb-1 sm:mb-2">{step.title}</h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-surface-lighter to-transparent" />
    </SectionWrapper>
  );
}
