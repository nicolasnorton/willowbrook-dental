import { Sparkles } from 'lucide-react'

const SERVICES = [
  { num: '01', name: 'Exams', detail: 'Routine oral examinations for new and returning patients.' },
  { num: '02', name: 'Cleanings', detail: 'Preventive dental cleanings scheduled in 30- or 60-minute slots.' },
  { num: '03', name: 'Whitening', detail: 'In-office or take-home whitening consultations.' },
  { num: '04', name: 'Fillings', detail: 'Standard restorative fillings—no unapproved specialties.' },
]

export default function ServicesAndHours() {
  return (
    <>
      <section id="services" className="scroll-mt-28 py-16 md:py-24 border-t border-white/10">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[0.2em] text-[#f0b4c4] font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                Approved Services Only
              </span>
              <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.6rem)] font-normal text-white">
                Exams, cleanings, whitening, and fillings
              </h2>
            </div>
            <p className="text-[13.5px] font-light text-white/65 max-w-sm">
              Strictly limited to these four procedures—unknown treatments trigger an immediate human handoff.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICES.map((s) => (
              <article key={s.name} className="glass-card p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-mono tracking-[0.18em] text-[#f0b4c4]/85">{s.num}</span>
                  <h3 className="mt-3 text-[18px] font-medium text-white">{s.name}</h3>
                  <p className="mt-2 text-[13.5px] font-light text-white/75 leading-relaxed">{s.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="hours" className="py-16 border-t border-white/10">
        <div className="shell grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-6 sm:p-7">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#f0b4c4]">Operating Schedule</span>
            <h3 className="mt-2 text-[18px] font-medium text-white">Austin, TX Demo Hours (America/Chicago)</h3>
            <ul className="mt-3 space-y-2 text-[14px] font-light text-white/80">
              <li className="flex justify-between border-b border-white/10 pb-1.5">
                <span>Monday – Thursday</span>
                <span>8:00 AM – 5:00 PM CT</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-1.5">
                <span>Friday</span>
                <span>8:00 AM – 2:00 PM CT</span>
              </li>
              <li className="flex justify-between text-white/55">
                <span>Saturday &amp; Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>
          <div className="glass-card p-6 sm:p-7">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#f0b4c4]">Safety &amp; Scope</span>
            <h3 className="mt-2 text-[18px] font-medium text-white">Clinical &amp; Demo Disclaimers</h3>
            <p className="mt-3 text-[14px] font-light text-white/80 leading-relaxed">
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
