export function MockDashboard() {
  return (
    <div className="bg-surface rounded-lg sm:rounded-xl border border-surface-lighter shadow-2xl overflow-hidden">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-surface-light border-b border-surface-lighter">
        <div className="flex gap-1 sm:gap-1.5">
          <div className="w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-red-400" />
          <div className="w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-yellow-400" />
          <div className="w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="bg-surface rounded-md sm:rounded-lg px-3 sm:px-4 py-0.5 sm:py-1 text-[10px] sm:text-xs text-muted border border-surface-lighter max-w-[200px] sm:max-w-xs w-full text-center truncate">
            barberbot.uz/private/admin
          </div>
        </div>
      </div>

      {/* Dashboard content */}
      <div className="flex">
        {/* Mini sidebar — hidden on mobile */}
        <div className="hidden md:block w-40 lg:w-48 bg-surface-light border-r border-surface-lighter p-3 lg:p-4 space-y-1.5 lg:space-y-2">
          <div className="flex items-center gap-2 mb-4 lg:mb-6">
            <div className="w-5 lg:w-6 h-5 lg:h-6 bg-primary rounded flex items-center justify-center">
              <span className="text-white text-[8px] lg:text-[10px] font-bold">B</span>
            </div>
            <span className="text-[10px] lg:text-xs font-bold text-accent">barberbot.uz</span>
          </div>
          {['Dashboard', 'Bandlar', 'Sartaroshlar', 'Xizmatlar', 'Mijozlar'].map((item, i) => (
            <div
              key={item}
              className={`px-2 lg:px-3 py-1.5 lg:py-2 rounded-md lg:rounded-lg text-[10px] lg:text-xs font-medium ${
                i === 0 ? 'bg-primary/15 text-primary' : 'text-muted'
              }`}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Main area */}
        <div className="flex-1 p-3 sm:p-4 lg:p-6 min-h-[240px] sm:min-h-[320px]">
          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-4 sm:mb-6">
            {[
              { label: 'Bugungi bandlar', value: '12', color: 'text-primary' },
              { label: 'Kutilayotgan', value: '5', color: 'text-yellow-500' },
              { label: 'Tasdiqlangan', value: '7', color: 'text-green-500' },
              { label: 'Bugungi daromad', value: '840K', color: 'text-primary' },
            ].map((stat) => (
              <div key={stat.label} className="bg-surface-light rounded-lg sm:rounded-xl p-2 sm:p-3 border border-surface-lighter">
                <p className="text-[8px] sm:text-[10px] text-muted truncate">{stat.label}</p>
                <p className={`text-sm sm:text-lg font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Mini table */}
          <div className="bg-surface-light rounded-lg sm:rounded-xl border border-surface-lighter overflow-hidden">
            <div className="px-3 sm:px-4 py-2 sm:py-2.5 border-b border-surface-lighter">
              <p className="text-[10px] sm:text-xs font-semibold text-accent">So'nggi bandlar</p>
            </div>
            <div className="divide-y divide-surface-lighter">
              {[
                { name: 'Azizbek', service: 'Soch olish', time: '10:00', status: 'Tasdiqlangan', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
                { name: 'Jasur', service: 'Kompleks', time: '11:30', status: 'Kutilmoqda', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
                { name: 'Sardor', service: 'Soqol olish', time: '14:00', status: 'Tasdiqlangan', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
              ].map((row) => (
                <div key={row.name} className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 text-[10px] sm:text-xs">
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <div className="w-6 sm:w-7 h-6 sm:h-7 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <span className="text-primary font-bold text-[8px] sm:text-[10px]">{row.name[0]}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-accent truncate">{row.name}</p>
                      <p className="text-muted truncate">{row.service}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0 ml-2">
                    <span className={`inline-block px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-medium ${row.statusColor}`}>
                      {row.status}
                    </span>
                    <p className="text-muted mt-0.5">{row.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
