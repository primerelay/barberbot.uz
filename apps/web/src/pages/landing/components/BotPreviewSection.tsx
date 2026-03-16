import { SectionWrapper } from './SectionWrapper';
import { MockTelegramChat } from './MockTelegramChat';

export function BotPreviewSection() {
  return (
    <SectionWrapper className="relative py-14 sm:py-20 lg:py-28 overflow-hidden">
      {/* Gradient mesh background */}
      <div className="absolute inset-0 bg-gradient-to-tl from-primary/5 via-surface-light/60 to-background" />

      {/* Wave divider top */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full h-8 sm:h-12 lg:h-16 text-background" preserveAspectRatio="none">
          <path d="M0 60V0c240 40 480 60 720 40S1200 0 1440 30v30H0z" fill="currentColor" />
        </svg>
      </div>

      {/* Floating decorative elements — hidden on mobile */}
      <div className="hidden sm:block absolute top-32 left-[5%] w-20 h-20 border border-blue-400/10 rounded-full animate-float" />
      <div className="hidden sm:block absolute bottom-40 right-[8%] w-16 h-16 border border-primary/10 rounded-2xl rotate-45 animate-float [animation-delay:2s]" />
      <div className="hidden sm:block absolute top-[40%] right-[15%] w-3 h-3 bg-blue-400/15 rounded-full" />
      <div className="hidden sm:block absolute bottom-[30%] left-[12%] w-4 h-4 bg-primary/10 rounded-full" />

      {/* Radial glow behind phone */}
      <div className="absolute top-1/2 left-1/2 lg:left-auto lg:right-[20%] -translate-y-1/2 -translate-x-1/2 lg:translate-x-0 w-[300px] sm:w-[400px] h-[400px] sm:h-[500px] bg-gradient-to-b from-blue-400/8 via-primary/5 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text — centered on mobile */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <span className="inline-block px-3 sm:px-4 py-1 bg-blue-500/10 text-blue-500 dark:text-blue-400 text-[10px] sm:text-xs font-semibold rounded-full mb-3 sm:mb-4 uppercase tracking-wider">Telegram Bot</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-accent">
              Telegram <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-primary">bot</span> orqali band qilish
            </h2>
            <p className="mt-3 sm:mt-4 text-muted text-sm sm:text-lg max-w-md mx-auto lg:mx-0">
              Mijozlaringiz Telegram orqali tez va qulay band qilishadi. Alohida ilova o'rnatish shart emas.
            </p>
            <ul className="mt-6 sm:mt-8 space-y-3 sm:space-y-4 text-left max-w-sm mx-auto lg:mx-0">
              {[
                "Xizmat va sartarosh tanlash",
                "Qulay vaqtni ko'rish va tanlash",
                "To'lov screenshotini yuborish",
                "Avtomatik eslatma olish",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 sm:gap-3">
                  <div className="w-5 h-5 bg-gradient-to-br from-primary/15 to-blue-500/10 rounded-full flex items-center justify-center mt-0.5 shrink-0">
                    <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm sm:text-base text-accent">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* Mockup — first on mobile for visual impact */}
          <div className="flex justify-center order-1 lg:order-2">
            <MockTelegramChat />
          </div>
        </div>
      </div>

      {/* Wave divider bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full h-8 sm:h-12 lg:h-16 text-background" preserveAspectRatio="none">
          <path d="M0 0v60c240-40 480-60 720-40s480 20 720-10V0H0z" fill="currentColor" />
        </svg>
      </div>
    </SectionWrapper>
  );
}
