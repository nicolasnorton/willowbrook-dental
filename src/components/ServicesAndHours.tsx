const SERVICES = [
  { name: 'Exams', detail: 'Routine oral examinations for new and returning patients.' },
  { name: 'Cleanings', detail: 'Preventive dental cleanings scheduled in 30- or 60-minute slots.' },
  { name: 'Whitening', detail: 'In-office or take-home whitening consultations.' },
  { name: 'Fillings', detail: 'Standard restorative fillings—no unapproved specialties.' },
]

export default function ServicesAndHours() {
  return (
    <>
      <section id="services" className="scroll-mt-28 py-16 md:py-24 border-t border-white/10">
        <div className="shell">
          <span className="text-[11.5px] uppercase tracking-[0.2em] text-[#f0b4c4] font-medium">
            Approved Services Only
          </span>
          <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)] font-normal text-white">
            Exams, cleanings, whitening, and fillings
          </h2>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICES.map((s) => (
              <article key={s.name} className="glass-card p-5">
                <h3 className="text-[17px] font-medium text-white">{s.name}</h3>
                <p className="mt-2 text-[13.5px] font-light text-white/70">{s.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="hours" className="py-16 border-t border-white/10">
        <div className="shell grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-6">
            <h3 className="text-[17px] font-medium text-white">Austin, TX Demo Hours (America/Chicago)</h3>
            <ul className="mt-3 space-y-1.5 text-[14px] font-light text-white/75">
              <li>Monday – Thursday: 8:00 AM – 5:00 PM CT</li>
              <li>Friday: 8:00 AM – 2:00 PM CT</li>
              <li>Saturday &amp; Sunday: Closed</li>
            </ul>
          </div>
          <div className="glass-card p-6">
            <h3 className="text-[17px] font-medium text-white">Clinical &amp; Demo Disclaimers</h3>
            <p className="mt-3 text-[14px] font-light text-white/75">
              This is a demonstration website for a fictional dental practice (Willowbrook Family Dental). No real clinical care is offered. If this is a medical emergency, call 911.
            </p>
          </div>
        </div>
      </section>

      <footer className="py-10 border-t border-white/10 text-[13px] text-white/55">
        <div className="shell flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span>Willowbrook Family Dental — Fictional Austin, TX Portfolio Demo</span>
          <span>No real clinical care offered • Emergency: Call 911</span>
        </div>
      </footer>
    </>
  )
}
