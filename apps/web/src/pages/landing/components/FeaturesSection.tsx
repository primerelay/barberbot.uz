import { SectionWrapper } from './SectionWrapper';
import { CalendarDays, CameraIcon, Users, BarChart3, MessageSquare, Bell } from 'lucide-react';

const features = [
  {
    icon: CalendarDays,
    title: 'Onlayn band qilish',
    desc: "Mijozlar Telegram bot orqali istalgan vaqtda o'zlariga qulay vaqtni band qilishlari mumkin.",
  },
  {
    icon: CameraIcon,
    title: "To'lov screenshot",
    desc: "Mijozlar to'lov screenshotini yuklashadi, siz tasdiqlaysiz — oddiy va ishonchli.",
  },
  {
    icon: Users,
    title: "Ko'p sartarosh",
    desc: "Har bir sartaroshning o'z ish grafigi, xizmatlari va bandlik jadvali alohida boshqariladi.",
  },
  {
    icon: BarChart3,
    title: 'Analitika',
    desc: "Kunlik, haftalik va oylik daromad, bandliklar soni va mijozlar statistikasi real vaqtda.",
  },
  {
    icon: MessageSquare,
    title: 'Telegram bot',
    desc: "Alohida bot yaratish shart emas — bitta bot orqali barcha sartaroshxonalar ishlaydi.",
  },
  {
    icon: Bell,
    title: 'Eslatmalar',
    desc: "Mijozlarga avtomatik eslatma yuboriladi — kelmaslik (no-show) kamayadi.",
  },
];

export function FeaturesSection() {
  return (
    <SectionWrapper id="features" className="relative py-14 sm:py-20 lg:py-28 overflow-hidden">
      {/* Background: subtle dot grid + corner glows */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="absolute -top-40 -right-40 w-72 sm:w-[500px] h-72 sm:h-[500px] bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-60 sm:w-[400px] h-60 sm:h-[400px] bg-gradient-to-tr from-orange-400/8 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <span className="inline-block px-3 sm:px-4 py-1 bg-primary/10 text-primary text-[10px] sm:text-xs font-semibold rounded-full mb-3 sm:mb-4 uppercase tracking-wider">Imkoniyatlar</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-accent">
            Barcha kerakli <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">imkoniyatlar</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-muted text-sm sm:text-lg">
            Sartaroshxonangizni professional darajada boshqarish uchun zarur bo'lgan hamma narsa.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group relative bg-surface/80 backdrop-blur-sm border border-surface-lighter rounded-xl sm:rounded-2xl p-5 sm:p-6 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Card corner glow on hover */}
              <div className="absolute -top-px -right-px w-20 h-20 bg-gradient-to-bl from-primary/10 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-br from-primary/15 to-primary/5 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:from-primary/25 group-hover:to-primary/10 transition-colors">
                  <f.icon className="w-5 sm:w-6 h-5 sm:h-6 text-primary" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-accent mb-1.5 sm:mb-2">{f.title}</h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
