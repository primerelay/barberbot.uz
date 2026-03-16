export function MockTelegramChat() {
  return (
    <div className="mx-auto w-64 sm:w-72 md:w-80">
      {/* Phone frame */}
      <div className="bg-surface rounded-[2rem] sm:rounded-[2.5rem] border-[3px] sm:border-4 border-surface-lighter shadow-2xl p-1.5 sm:p-2">
        <div className="bg-surface-light rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden">
          {/* Status bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-1.5 sm:py-2 text-[10px] sm:text-xs text-muted">
            <span>9:41</span>
            <div className="flex items-center gap-1">
              <div className="w-3 sm:w-4 h-1.5 sm:h-2 bg-muted/50 rounded-sm" />
              <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-muted/50 rounded-full" />
            </div>
          </div>

          {/* Chat header */}
          <div className="bg-primary/10 px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 sm:gap-3">
            <div className="w-6 sm:w-8 h-6 sm:h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white text-[10px] sm:text-xs font-bold">B</span>
            </div>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-accent">Barber Shop Bot</p>
              <p className="text-[10px] sm:text-xs text-muted">online</p>
            </div>
          </div>

          {/* Chat body */}
          <div className="p-2.5 sm:p-3 space-y-2 sm:space-y-2.5 min-h-[280px] sm:min-h-[340px] bg-surface">
            {/* Bot message */}
            <div className="bg-primary/10 rounded-2xl rounded-tl-md px-3 sm:px-3.5 py-1.5 sm:py-2 max-w-[88%]">
              <p className="text-xs sm:text-sm text-accent">Assalomu alaykum! Xizmatni tanlang:</p>
            </div>

            {/* Inline keyboard */}
            <div className="space-y-1 sm:space-y-1.5 max-w-[88%]">
              {['Soch olish — 50 000', 'Soqol olish — 30 000', 'Kompleks — 70 000'].map((s) => (
                <div key={s} className="bg-primary/5 border border-primary/20 rounded-lg sm:rounded-xl px-2.5 sm:px-3 py-1.5 sm:py-2 text-center">
                  <p className="text-[10px] sm:text-xs font-medium text-primary">{s}</p>
                </div>
              ))}
            </div>

            {/* User reply */}
            <div className="bg-surface-lighter rounded-2xl rounded-tr-md px-3 sm:px-3.5 py-1.5 sm:py-2 max-w-[70%] ml-auto">
              <p className="text-xs sm:text-sm text-accent">Kompleks</p>
            </div>

            {/* Bot response */}
            <div className="bg-primary/10 rounded-2xl rounded-tl-md px-3 sm:px-3.5 py-1.5 sm:py-2 max-w-[88%]">
              <p className="text-xs sm:text-sm text-accent">Sartaroshni tanlang:</p>
            </div>

            {/* Barber buttons */}
            <div className="grid grid-cols-2 gap-1 sm:gap-1.5 max-w-[88%]">
              {['Jamshid', 'Otabek', 'Sardor', 'Alisher'].map((name) => (
                <div key={name} className="bg-primary/5 border border-primary/20 rounded-lg sm:rounded-xl px-2 py-1.5 sm:py-2 text-center">
                  <p className="text-[10px] sm:text-xs font-medium text-primary">{name}</p>
                </div>
              ))}
            </div>

            {/* User reply */}
            <div className="bg-surface-lighter rounded-2xl rounded-tr-md px-3 sm:px-3.5 py-1.5 sm:py-2 max-w-[70%] ml-auto">
              <p className="text-xs sm:text-sm text-accent">Jamshid</p>
            </div>

            {/* Confirmation */}
            <div className="bg-primary/10 rounded-2xl rounded-tl-md px-3 sm:px-3.5 py-2 sm:py-2.5 max-w-[88%]">
              <p className="text-xs sm:text-sm text-accent leading-relaxed">
                Buyurtmangiz:<br />
                <span className="font-medium">Kompleks</span> — Jamshid<br />
                <span className="text-muted text-[10px] sm:text-xs">Bugun, 15:00</span>
              </p>
            </div>

            <div className="max-w-[88%]">
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg sm:rounded-xl px-2.5 sm:px-3 py-1.5 sm:py-2 text-center">
                <p className="text-[10px] sm:text-xs font-medium text-green-600 dark:text-green-400">Tasdiqlash</p>
              </div>
            </div>
          </div>

          {/* Input bar */}
          <div className="px-2.5 sm:px-3 py-2 sm:py-2.5 border-t border-surface-lighter flex items-center gap-2">
            <div className="flex-1 bg-surface-light rounded-full px-3 sm:px-4 py-1.5 sm:py-2">
              <p className="text-[10px] sm:text-xs text-dim">Xabar yozing...</p>
            </div>
            <div className="w-7 sm:w-8 h-7 sm:h-8 bg-primary rounded-full flex items-center justify-center shrink-0">
              <svg className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
