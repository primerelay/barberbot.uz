export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-surface-lighter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1 text-center sm:text-left">
            <p className="text-xl sm:text-2xl font-bold text-accent mb-3 sm:mb-4">
              barberbot<span className="text-primary">.uz</span>
            </p>
            <p className="text-xs sm:text-sm text-muted leading-relaxed max-w-xs mx-auto sm:mx-0">
              Sartaroshxonalar uchun avtomatlashtirilgan boshqaruv platformasi.
            </p>
          </div>

          {/* Platform */}
          <div className="text-center sm:text-left">
            <h4 className="text-xs sm:text-sm font-semibold text-accent mb-3 sm:mb-4">Platforma</h4>
            <ul className="space-y-2 sm:space-y-2.5">
              {[
                { href: '#features', label: 'Imkoniyatlar' },
                { href: '#how-it-works', label: 'Qanday ishlaydi' },
                { href: '#pricing', label: 'Narxlar' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-xs sm:text-sm text-muted hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="text-center sm:text-left">
            <h4 className="text-xs sm:text-sm font-semibold text-accent mb-3 sm:mb-4">Aloqa</h4>
            <ul className="space-y-2 sm:space-y-2.5">
              <li>
                <a
                  href="tel:+998934845855"
                  className="text-xs sm:text-sm text-muted hover:text-primary transition-colors"
                >
                  +998 93 484 58 55
                </a>
              </li>
              <li>
                <a
                  href="mailto:tjoraqozi@gmail.com"
                  className="text-xs sm:text-sm text-muted hover:text-primary transition-colors break-all"
                >
                  tjoraqozi@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/joraqozi_0102"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm text-muted hover:text-primary transition-colors"
                >
                  @joraqozi_0102
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="text-center sm:text-left">
            <h4 className="text-xs sm:text-sm font-semibold text-accent mb-3 sm:mb-4">Huquqiy</h4>
            <ul className="space-y-2 sm:space-y-2.5">
              <li>
                <span className="text-xs sm:text-sm text-muted">Foydalanish shartlari</span>
              </li>
              <li>
                <span className="text-xs sm:text-sm text-muted">Maxfiylik siyosati</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 pt-4 sm:pt-6 border-t border-surface-lighter flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4">
          <p className="text-[10px] sm:text-xs text-dim">
            &copy; {year} barberbot.uz — Barcha huquqlar himoyalangan.
          </p>
          <p className="text-[10px] sm:text-xs text-dim">
            O'zbekistonda ishlab chiqilgan
          </p>
        </div>
      </div>
    </footer>
  );
}
