import { useState, type FormEvent } from 'react'
import { getWillowbrookHoursStatus } from '../lib/officeHours'
import { isMockModeEnabled } from '../lib/willowbrookAgent'

type DentalService = 'exam' | 'cleaning' | 'whitening' | 'filling'

export default function BookingSection() {
  const hours = getWillowbrookHoursStatus()
  const mockMode = isMockModeEnabled()

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [isNewPatient, setIsNewPatient] = useState(true)
  const [reason, setReason] = useState<DentalService>('cleaning')
  const [preferredDays, setPreferredDays] = useState('Friday morning (example data)')
  const [insuranceNote, setInsuranceNote] = useState('')
  const [inPain, setInPain] = useState(false)

  const [submittedState, setSubmittedState] = useState<'idle' | 'booked' | 'after_hours' | 'escalated'>('idle')

  function fillExample() {
    setName('Jordan Lee (example data)')
    setPhone('+15125550199')
    setEmail('jordan.lee@example.com')
    setIsNewPatient(true)
    setReason('cleaning')
    setPreferredDays('Friday morning (example data)')
    setInsuranceNote('Checking front-desk verification (example data)')
    setInPain(false)
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (inPain) {
      setSubmittedState('escalated')
      return
    }
    setSubmittedState(hours.isOpenNow ? 'booked' : 'after_hours')
  }

  return (
    <section id="book" className="scroll-mt-28 py-16 md:py-24 border-t border-white/10">
      <div className="shell max-w-3xl">
        <span className="text-[11.5px] uppercase tracking-[0.2em] text-[#f0b4c4] font-medium">
          New Patient Booking
        </span>
        <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)] font-normal text-white">
          Request a 30- or 60-minute slot
        </h2>
        <p className="mt-2 text-[14.5px] font-light text-white/70">
          Every booking creates a GoHighLevel calendar slot and a human-review task. {mockMode ? '(Running in Demo Mock Mode.)' : ''}
        </p>

        {submittedState !== 'idle' ? (
          <div className="mt-7 glass-card p-6 sm:p-8 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] bg-white text-[#1d1418] font-medium">
              {submittedState === 'escalated'
                ? 'Human Handoff Created (Pain Reported)'
                : submittedState === 'after_hours'
                ? 'After-Hours Request Queued'
                : 'New-Patient Slot Reserved (Demo)'}
            </span>

            <h3 className="text-[22px] font-normal text-white">
              {submittedState === 'escalated'
                ? 'Please call 911 if this is a medical emergency.'
                : submittedState === 'after_hours'
                ? `Next open window: ${hours.nextOpenWindow}`
                : 'Appointment request logged for human review'}
            </h3>

            <p className="text-[14px] text-white/75 font-light">
              Patient: {name} • Service: {reason} • New Patient: {isNewPatient ? 'Yes' : 'No'} • GHL Task ID: ghl_task_form_01 (example data)
            </p>

            <button
              type="button"
              onClick={() => setSubmittedState('idle')}
              className="btn-pearl"
            >
              Submit Another Demo Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-7 glass-card p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={fillExample}
                className="btn-ink !py-2 !px-4 !text-[12.5px]"
              >
                Fill Example Data (Jordan Lee)
              </button>
              <span className="text-[12px] text-white/60">Fictional Austin practice</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="wb-name" className="block text-[12.5px] text-white/80 mb-1">Full Name</label>
                <input
                  id="wb-name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jordan Lee (example data)"
                  className="w-full rounded-xl px-4 py-2.5 text-[14px] bg-black/50 text-white border border-white/15 focus-visible:outline-2 focus-visible:outline-[#f0b4c4] focus-visible:outline-offset-2 focus:border-[#f0b4c4]"
                />
              </div>
              <div>
                <label htmlFor="wb-phone" className="block text-[12.5px] text-white/80 mb-1">Phone</label>
                <input
                  id="wb-phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+15125550199"
                  className="w-full rounded-xl px-4 py-2.5 text-[14px] bg-black/50 text-white border border-white/15 focus-visible:outline-2 focus-visible:outline-[#f0b4c4] focus-visible:outline-offset-2 focus:border-[#f0b4c4]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="wb-email" className="block text-[12.5px] text-white/80 mb-1">Email</label>
                <input
                  id="wb-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jordan.lee@example.com"
                  className="w-full rounded-xl px-4 py-2.5 text-[14px] bg-black/50 text-white border border-white/15 focus-visible:outline-2 focus-visible:outline-[#f0b4c4] focus-visible:outline-offset-2 focus:border-[#f0b4c4]"
                />
              </div>
              <div>
                <label htmlFor="wb-reason" className="block text-[12.5px] text-white/80 mb-1">Reason for Visit</label>
                <select
                  id="wb-reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value as DentalService)}
                  className="w-full rounded-xl px-4 py-2.5 text-[14px] bg-[#0d1711] text-white border border-white/15 focus-visible:outline-2 focus-visible:outline-[#f0b4c4] focus-visible:outline-offset-2 focus:border-[#f0b4c4]"
                >
                  <option value="exam">Exam</option>
                  <option value="cleaning">Cleaning</option>
                  <option value="whitening">Whitening</option>
                  <option value="filling">Filling</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="wb-days" className="block text-[12.5px] text-white/80 mb-1">Preferred Days</label>
                <input
                  id="wb-days"
                  value={preferredDays}
                  onChange={(e) => setPreferredDays(e.target.value)}
                  className="w-full rounded-xl px-4 py-2.5 text-[14px] bg-black/50 text-white border border-white/15 focus-visible:outline-2 focus-visible:outline-[#f0b4c4] focus-visible:outline-offset-2 focus:border-[#f0b4c4]"
                />
              </div>
              <div>
                <label htmlFor="wb-ins" className="block text-[12.5px] text-white/80 mb-1">Insurance Question (Optional)</label>
                <input
                  id="wb-ins"
                  value={insuranceNote}
                  onChange={(e) => setInsuranceNote(e.target.value)}
                  placeholder="Team verifies manually"
                  className="w-full rounded-xl px-4 py-2.5 text-[14px] bg-black/50 text-white border border-white/15 focus-visible:outline-2 focus-visible:outline-[#f0b4c4] focus-visible:outline-offset-2 focus:border-[#f0b4c4]"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-6 text-[13.5px] text-white/85">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isNewPatient}
                  onChange={(e) => setIsNewPatient(e.target.checked)}
                  className="accent-[#f0b4c4]"
                />
                New Patient
              </label>

              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inPain}
                  onChange={(e) => setInPain(e.target.checked)}
                  className="accent-[#f0b4c4]"
                />
                Currently experiencing pain (triggers immediate human handoff)
              </label>
            </div>

            {inPain && (
              <p className="text-[13px] text-[#f0b4c4] bg-black/50 border border-[#f0b4c4]/40 rounded-xl px-4 py-2.5">
                If this is a medical emergency, call 911 immediately. Submitting will create a priority human-review task rather than automated scheduling.
              </p>
            )}

            <button type="submit" className="btn-pearl">
              Request Appointment Slot
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
