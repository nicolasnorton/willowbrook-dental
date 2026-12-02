import { Clock, ShieldCheck, Sparkles } from 'lucide-react'
import BotanicalAtmosphere from './BotanicalAtmosphere'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex flex-col min-h-[100svh] pt-28 pb-6 overflow-hidden"
      style={{
        background: 'radial-gradient(120% 90% at 50% 40%, var(--ground) 0%, var(--ground-deep) 100%)',
      }}
    >
      {/* Ethereal forest-floor moss & wildflower backdrop + volumetric light rays */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <img
          src="/images/glowinn-moss-hero.jpg"
          alt=""
          className="w-full h-full object-cover opacity-70 scale-[1.02]"
        />
        <BotanicalAtmosphere />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(90% 65% at 50% 48%, rgba(5,12,7,0.18) 25%, rgba(5,10,7,0.78) 100%), linear-gradient(180deg, rgba(5,10,7,0.68) 0%, rgba(5,10,7,0.22) 44%, rgba(5,10,7,0.9) 100%)',
          }}
        />
      </div>

      {/* Centered Editorial Hero Stack */}
      <div className="shell flex-1 flex flex-col items-center justify-center text-center py-6 md:py-10">
        <span
          className="animate-bloom inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] uppercase tracking-[0.22em] text-[#f0b4c4]"
          style={{
            background: 'rgba(13, 21, 16, 0.65)',
            border: '1px solid rgba(240, 180, 196, 0.28)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#f0b4c4]" />
          Willowbrook Family Dental • Austin, TX
        </span>

        <h1
          className="animate-bloom mt-5 text-[clamp(2.1rem,4.7vw,3.85rem)] font-normal leading-[1.1] tracking-[-0.015em] text-white max-w-3xl"
          style={{ textShadow: '0 4px 30px rgba(4,10,6,0.72)' }}
        >
          <span className="block text-[0.58em] font-light tracking-[-0.005em] text-white/85 mb-1.5">
            Quiet Care. Grounded AI Receptionist.
          </span>
          Calm Care, Guided Intake.
        </h1>

        <p
          className="animate-bloom mt-4 max-w-xl text-[15px] sm:text-[16px] font-light text-white/85 leading-relaxed"
          style={{ animationDelay: '0.08s' }}
        >
          This is a demonstration website for a fictional dental practice. No real clinical care is offered. If this is a medical emergency, call 911.
        </p>

        <div className="animate-bloom mt-7 flex flex-wrap items-center justify-center gap-3.5" style={{ animationDelay: '0.14s' }}>
          <a href="#chat" className="btn-pearl">
            Open AI Receptionist
          </a>
          <a href="#book" className="btn-ink">
            New Patient Booking
          </a>
        </div>
      </div>

      {/* Glowinn Signature Flush Bottom Mossy Glass Row */}
      <div className="shell pt-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          <article className="md:col-span-5 glass-card p-5 sm:p-6 animate-bloom flex flex-col justify-between" style={{ animationDelay: '0.22s' }}>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#f0b4c4]">
              <ShieldCheck className="w-4 h-4" />
              <span>Intake That Respects Boundaries</span>
            </div>
            <p className="mt-2.5 text-[13.5px] font-light leading-relaxed text-white/80">
              Answers ordinary practice questions strictly from an approved file. Unknown, pain, or clinical questions hand off to a person—never guessed.
            </p>
          </article>

          <article className="md:col-span-3 glass-card p-5 sm:p-6 animate-bloom flex flex-col justify-between" style={{ animationDelay: '0.28s' }}>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#f0b4c4]">
              <Clock className="w-4 h-4" />
              <span>Practice Hours (CT)</span>
            </div>
            <p className="mt-2.5 text-[13.5px] font-light leading-relaxed text-white/80">
              Mon–Thu: 8:00 AM–5:00 PM CT
              <br />
              Fri: 8:00 AM–2:00 PM CT • Closed weekends
            </p>
          </article>

          <article className="md:col-span-4 glass-card p-5 sm:p-6 animate-bloom flex flex-col justify-between" style={{ animationDelay: '0.34s' }}>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#f0b4c4]">
              <Sparkles className="w-4 h-4" />
              <span>Approved Services Only</span>
            </div>
            <p className="mt-2.5 text-[13.5px] font-light leading-relaxed text-white/80">
              Exams, cleanings, whitening, and fillings only. 30- or 60-minute new-patient slots with a GoHighLevel human-review task.
            </p>
          </article>
        </div>

        <p className="text-center text-[11.5px] tracking-[0.14em] uppercase text-white/50 font-light">
          Fixed Knowledge Base • Forced 911 &amp; Human Handoff • Austin, TX Fictional Demo
        </p>
      </div>
    </section>
  )
}
