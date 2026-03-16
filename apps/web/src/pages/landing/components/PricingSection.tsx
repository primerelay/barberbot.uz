import { SectionWrapper } from './SectionWrapper';
import { Phone, Mail, Send } from 'lucide-react';

export function PricingSection() {
  return (
    <SectionWrapper id="pricing" className="relative py-14 sm:py-20 lg:py-28 overflow-hidden">
      {/* Dark contrasting background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface-light/30 to-background" />

      {/* Radial glow behind card */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-gradient-to-b from-primary/10 via-primary/5 to-transparent rounded-full blur-3xl" />

      {/* Corner accents — smaller on mobile */}
      <div className="absolute top-0 right-0 w-40 sm:w-[300px] h-40 sm:h-[300px] bg-gradient-to-bl from-primary/8 to-transparent blur-3xl" />
      <div className="absolute bottom-0 left-0 w-40 sm:w-[300px] h-40 sm:h-[300px] bg-gradient-to-tr from-orange-400/6 to-transparent blur-3xl" />

      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block px-3 sm:px-4 py-1 bg-primary/10 text-primary text-[10px] sm:text-xs font-semibold rounded-full mb-3 sm:mb-4 uppercase tracking-wider">Narxlar</span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-accent">
          Qulay <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">narx</span>
        </h2>
        <p className="mt-3 sm:mt-4 text-muted text-sm sm:text-lg max-w-xl mx-auto">
          Sartaroshxonangizni professional darajada boshqaring — oyiga atigi 250 000 so'm.
        </p>

        <div className="mt-8 sm:mt-12 bg-surface/80 backdrop-blur-sm border border-surface-lighter rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-12 max-w-lg mx-auto relative overflow-hidden group hover:border-primary/20 transition-colors">
          {/* Decorative gradient top bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-orange-400 to-primary-600" />

          {/* Hover glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          <div className="relative">
            <div className="mb-5 sm:mb-6">
              <span className="text-4xl sm:text-5xl font-extrabold text-accent">250 000</span>
              <span className="text-lg sm:text-xl text-muted ml-1.5 sm:ml-2">so'm / oy</span>
            </div>

            <ul className="text-left space-y-2.5 sm:space-y-3 mb-6 sm:mb-8">
              {[
                'Cheksiz bandliklar',
                'Telegram bot integratsiyasi',
                "To'lov screenshot boshqaruvi",
                "Ko'p sartarosh qo'llab-quvvatlash",
                'Analitika va hisobotlar',
                'Avtomatik eslatmalar',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm">
                  <svg className="w-4 sm:w-5 h-4 sm:h-5 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-accent">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://t.me/joraqozi_0102"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full px-6 sm:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-primary to-primary-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all hover:-translate-y-0.5 text-sm sm:text-base"
            >
              Ulashni boshlash
            </a>
          </div>
        </div>

        {/* Contact info */}
        <div className="mt-10 sm:mt-16">
          <h3 className="text-lg sm:text-xl font-semibold text-accent mb-4 sm:mb-6">Bog'lanish</h3>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <a
              href="tel:+998934845855"
              className="flex items-center justify-center sm:justify-start gap-2.5 sm:gap-3 px-4 sm:px-5 py-2.5 rounded-xl bg-surface/60 border border-surface-lighter text-muted hover:text-primary hover:border-primary/20 transition-all text-sm"
            >
              <Phone size={16} className="shrink-0" />
              <span>+998 93 484 58 55</span>
            </a>
            <a
              href="mailto:tjoraqozi@gmail.com"
              className="flex items-center justify-center sm:justify-start gap-2.5 sm:gap-3 px-4 sm:px-5 py-2.5 rounded-xl bg-surface/60 border border-surface-lighter text-muted hover:text-primary hover:border-primary/20 transition-all text-sm"
            >
              <Mail size={16} className="shrink-0" />
              <span>tjoraqozi@gmail.com</span>
            </a>
            <a
              href="https://t.me/joraqozi_0102"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center sm:justify-start gap-2.5 sm:gap-3 px-4 sm:px-5 py-2.5 rounded-xl bg-surface/60 border border-surface-lighter text-muted hover:text-primary hover:border-primary/20 transition-all text-sm"
            >
              <Send size={16} className="shrink-0" />
              <span>@joraqozi_0102</span>
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
