export function HeroSection() {
  return (
    <section className="relative min-h-[calc(100dvh-64px)] sm:min-h-screen flex items-center overflow-hidden pt-16 sm:pt-20">
      {/* Gradient mesh background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Animated blobs — smaller on mobile */}
      <div className="absolute top-20 -left-20 sm:-left-32 w-64 sm:w-[500px] h-64 sm:h-[500px] bg-gradient-to-br from-primary/15 to-primary/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-10 -right-20 sm:-right-40 w-52 sm:w-[400px] h-52 sm:h-[400px] bg-gradient-to-tl from-primary/20 to-orange-300/10 rounded-full blur-3xl animate-pulse-slow [animation-delay:2s]" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 sm:w-[700px] h-80 sm:h-[700px] bg-primary/5 rounded-full blur-[120px]" />

      {/* Decorative geometric shapes — hidden on mobile */}
      <div className="hidden sm:block absolute top-32 right-[15%] w-20 h-20 border border-primary/10 rounded-2xl rotate-12 animate-float" />
      <div className="hidden sm:block absolute bottom-40 left-[10%] w-14 h-14 border border-primary/15 rounded-full animate-float [animation-delay:1.5s]" />
      <div className="hidden sm:block absolute top-[60%] right-[8%] w-8 h-8 bg-primary/10 rounded-lg rotate-45 animate-float [animation-delay:3s]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Text */}
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 bg-primary/10 text-primary text-xs sm:text-sm font-medium rounded-full mb-4 sm:mb-6 opacity-0 animate-fade-in [animation-delay:0.1s] [animation-fill-mode:forwards]">
            <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-primary rounded-full" />
            Sartaroshxonalar uchun #1 platforma
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-accent leading-tight opacity-0 animate-fade-in-up [animation-delay:0.2s] [animation-fill-mode:forwards]">
            Sartaroshxonangizni{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">avtomatlashtiring</span>
          </h1>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-muted max-w-lg mx-auto lg:mx-0 opacity-0 animate-fade-in-up [animation-delay:0.4s] [animation-fill-mode:forwards]">
            Telegram bot orqali onlayn band qilish, to'lovlarni boshqarish va mijozlar bazasini yuritish — barchasi bitta platformada.
          </p>
          <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3 sm:gap-4 mt-6 sm:mt-8 opacity-0 animate-fade-in-up [animation-delay:0.6s] [animation-fill-mode:forwards]">
            <a
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 bg-gradient-to-r from-primary to-primary-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all hover:-translate-y-0.5"
            >
              Boshlash
            </a>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 border border-surface-lighter text-accent font-semibold rounded-xl hover:bg-surface hover:border-primary/20 transition-all"
            >
              Qanday ishlaydi?
            </a>
          </div>
          <div className="flex items-center justify-center lg:justify-start gap-4 sm:gap-6 mt-8 sm:mt-10 text-xs sm:text-sm text-muted opacity-0 animate-fade-in [animation-delay:0.8s] [animation-fill-mode:forwards]">
            <span className="flex items-center gap-1.5 sm:gap-2">
              <svg className="w-4 h-4 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              Oyiga 250 000 so'm
            </span>
            <span className="flex items-center gap-1.5 sm:gap-2">
              <svg className="w-4 h-4 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              Telegram bot tayyor
            </span>
          </div>
        </div>

        {/* Phone mockup — visible on mobile (smaller) + desktop */}
        <div className="flex justify-center mt-4 lg:mt-0 opacity-0 animate-fade-in-up [animation-delay:0.5s] [animation-fill-mode:forwards]">
          <div className="relative">
            {/* Glow behind phone */}
            <div className="absolute -inset-8 bg-gradient-to-b from-primary/20 via-primary/10 to-transparent rounded-full blur-3xl" />
            <div className="animate-float relative">
              <div className="w-56 sm:w-64 lg:w-72 bg-surface rounded-[2rem] sm:rounded-[2.5rem] border-[3px] sm:border-4 border-surface-lighter shadow-2xl p-1.5 sm:p-2">
                <div className="bg-surface-light rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden">
                  {/* Status bar */}
                  <div className="flex items-center justify-between px-4 sm:px-6 py-1.5 sm:py-2 text-[10px] sm:text-xs text-muted">
                    <span>9:41</span>
                    <div className="flex gap-1">
                      <div className="w-3 sm:w-4 h-1.5 sm:h-2 bg-muted/50 rounded-sm" />
                      <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-muted/50 rounded-full" />
                    </div>
                  </div>
                  {/* Telegram header */}
                  <div className="bg-primary/10 px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 sm:gap-3">
                    <div className="w-6 sm:w-8 h-6 sm:h-8 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-[10px] sm:text-xs font-bold">B</span>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-accent">Elite Barbershop</p>
                      <p className="text-[10px] sm:text-xs text-muted">bot</p>
                    </div>
                  </div>
                  {/* Chat messages */}
                  <div className="p-2.5 sm:p-4 space-y-2 sm:space-y-3 min-h-[200px] sm:min-h-[280px]">
                    <div className="bg-primary/10 rounded-2xl rounded-tl-md px-3 sm:px-4 py-1.5 sm:py-2 max-w-[85%]">
                      <p className="text-xs sm:text-sm text-accent">Xush kelibsiz! Xizmatni tanlang:</p>
                    </div>
                    <div className="space-y-1 sm:space-y-1.5">
                      {['Soch olish — 50,000', 'Soqol olish — 30,000', 'Kompleks — 70,000'].map((s) => (
                        <div key={s} className="bg-primary/5 border border-primary/20 rounded-lg sm:rounded-xl px-2 sm:px-3 py-1.5 sm:py-2 text-center">
                          <p className="text-[10px] sm:text-xs font-medium text-primary">{s}</p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-surface-lighter rounded-2xl rounded-tr-md px-3 sm:px-4 py-1.5 sm:py-2 max-w-[75%] ml-auto">
                      <p className="text-xs sm:text-sm text-accent">Soch olish</p>
                    </div>
                    <div className="bg-primary/10 rounded-2xl rounded-tl-md px-3 sm:px-4 py-1.5 sm:py-2 max-w-[85%]">
                      <p className="text-xs sm:text-sm text-accent">Sartaroshni tanlang:</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative rings — hidden on mobile */}
            <div className="hidden sm:block absolute -z-10 inset-0 scale-110">
              <div className="absolute inset-0 border-2 border-primary/10 rounded-[3rem] rotate-3" />
              <div className="absolute inset-0 border-2 border-primary/5 rounded-[3rem] -rotate-3 scale-105" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade divider */}
      <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
