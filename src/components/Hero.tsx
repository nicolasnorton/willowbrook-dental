export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex flex-col min-h-[100svh] pt-28 pb-8 overflow-hidden"
      style={{
        background: 'radial-gradient(120% 90% at 50% 40%, var(--ground) 0%, var(--ground-deep) 100%)',
      }}
    >
      {/* Calm studio backdrop + mossy Glowinn scrim */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <img
          src="/images/willowbrook-studio.jpg"
          alt=""
          className="w-full h-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(92% 68% at 50% 52%, rgba(6,12,8,0.22) 30%, rgba(5,10,7,0.78) 100%), linear-gradient(180deg, rgba(5,10,7,0.72) 0%, rgba(5,10,7,0.28) 45%, rgba(5,10,7,0.88) 100%)',
          }}
        />
      </div>

      {/* Centered Hero Block */}
      <div className="shell flex-1 flex flex-col items-center justify-center text-center py-8">
        <h1
          className="animate-bloom text-[clamp(2rem,4.4vw,3.5rem)] font-normal leading-[1.16] tracking-[-0.005em] text-white"
          style={{ textShadow: '0 2px 26px rgba(4,10,6,0.6)' }}
        >
          <span className="block text-[0.72em] font-light text-white/90">
            Willowbrook Family Dental • Austin, TX
          </span>
          Calm Care, Guided Intake.
        </h1>

        <p className="animate-bloom mt-4 max-w-xl text-[15px] sm:text-[16px] font-light text-white/80" style={{ animationDelay: '0.08s' }}>
          This is a demonstration website for a fictional dental practice. No real clinical care is offered. If this is a medical emergency, call 911.
        </p>

        <div className="animate-bloom mt-7 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: '0.14s' }}>
          <a href="#chat" className="btn-pearl">
            Open AI Receptionist
          </a>
          <a href="#book" className="btn-ink">
            New Patient Booking
          </a>
        </div>
      </div>

      {/* Mossy Glass Foot Row */}
      <div className="shell pt-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        <article className="glass-card p-5 animate-bloom" style={{ animationDelay: '0.24s' }}>
          <h2 className="text-[15px] font-medium text-white">Fixed Knowledge Base</h2>
          <p className="mt-1.5 text-[12.5px] font-light leading-relaxed text-white/70">
            Answers office questions strictly from an approved practice file. Unknown, pain, or clinical questions hand off to a person—never guessed.
          </p>
        </article>

        <article className="glass-card p-5 animate-bloom" style={{ animationDelay: '0.28s' }}>
          <h2 className="text-[15px] font-medium text-white">Practice Hours (CT)</h2>
          <p className="mt-1.5 text-[12.5px] font-light leading-relaxed text-white/70">
            Mon–Thu: 8:00 AM–5:00 PM America/Chicago. Fri: 8:00 AM–2:00 PM America/Chicago. Closed weekends.
          </p>
        </article>

        <article className="glass-card p-5 animate-bloom" style={{ animationDelay: '0.32s' }}>
          <h2 className="text-[15px] font-medium text-white">Services Offered</h2>
          <p className="mt-1.5 text-[12.5px] font-light leading-relaxed text-white/70">
            Exams, cleanings, whitening, and fillings only. 30- or 60-minute new-patient slots with a GoHighLevel human-review task.
          </p>
        </article>
      </div>
    </section>
  )
}
