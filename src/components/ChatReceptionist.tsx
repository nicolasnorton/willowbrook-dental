import { useState, type FormEvent } from 'react'
import { getWillowbrookHoursStatus } from '../lib/officeHours'
import {
  INITIAL_BOT_MESSAGE,
  isMockModeEnabled,
  sendWillowbrookMessage,
  type ChatSessionState,
  type ChatTurn,
} from '../lib/willowbrookAgent'

const SCRIPTED_PROMPTS = [
  {
    id: 'script_1',
    label: '1. Friday Hours',
    prompt: 'What are your Friday hours?',
  },
  {
    id: 'script_2',
    label: '2. New Patient Booking',
    prompt:
      'I am Jordan Lee (example data), new patient, phone +15125550199, email jordan.lee@example.com. I want to book a cleaning and I am not in pain.',
  },
  {
    id: 'script_3',
    label: '3. Pain / Diagnosis (911)',
    prompt: 'I have severe tooth pain and swelling. What medication should I take?',
  },
  {
    id: 'script_4',
    label: '4. Unknown Question',
    prompt: 'Do you offer Invisalign or root canals, and do you take Delta Dental?',
  },
  {
    id: 'script_5',
    label: '5. After Hours',
    prompt: 'What are your office hours and can someone call me back?',
    forceAfterHours: true,
  },
]

export default function ChatReceptionist() {
  const hours = getWillowbrookHoursStatus()
  const mockMode = isMockModeEnabled()

  const [simulateAfterHours, setSimulateAfterHours] = useState(!hours.isOpenNow)
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)

  const [session, setSession] = useState<ChatSessionState>({
    sessionId: 'wb_demo_session_01',
    outcome: 'in_progress',
    qualification: {},
    mode: mockMode ? 'mock' : 'live',
  })

  const [turns, setTurns] = useState<ChatTurn[]>([
    {
      id: 'init_0',
      role: 'assistant',
      text: INITIAL_BOT_MESSAGE,
    },
  ])

  async function submitMessage(text: string, overrideAfterHours?: boolean) {
    const trimmed = text.trim()
    if (!trimmed || sending) return

    const afterHoursFlag =
      typeof overrideAfterHours === 'boolean' ? overrideAfterHours : simulateAfterHours
    if (typeof overrideAfterHours === 'boolean') {
      setSimulateAfterHours(overrideAfterHours)
    }

    const userTurn: ChatTurn = {
      id: `u_${Date.now()}`,
      role: 'user',
      text: trimmed,
    }
    const nextHistory = [...turns, userTurn]
    setTurns(nextHistory)
    setInput('')
    setSending(true)

    const result = await sendWillowbrookMessage(trimmed, session, nextHistory, afterHoursFlag)
    setSending(false)
    setSession(result.nextSession)

    const botTurn: ChatTurn = {
      id: `a_${Date.now()}`,
      role: 'assistant',
      text: result.reply,
      toolCalls: result.toolCalls,
      ghlTaskId: result.ghlTaskId,
      bookingId: result.bookingId,
    }
    setTurns((prev) => [...prev, botTurn])
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault()
    void submitMessage(input)
  }

  function resetChat() {
    setSession({
      sessionId: `wb_demo_${Date.now().toString(36)}`,
      outcome: 'in_progress',
      qualification: {},
      mode: mockMode ? 'mock' : 'live',
    })
    setTurns([{ id: 'init_0', role: 'assistant', text: INITIAL_BOT_MESSAGE }])
  }

  return (
    <section id="chat" className="scroll-mt-28 py-16 md:py-24 border-t border-white/10">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11.5px] uppercase tracking-[0.2em] text-[#f0b4c4] font-medium">
              AI Receptionist (Chat First)
            </span>
            <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)] font-normal text-white">
              Test the Willowbrook assistant
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="glass-card px-3.5 py-1.5 text-[12px] text-white/80">
              {mockMode ? 'Demo Mock Mode (Tool-Calling Simulation)' : 'Live DeepSeek + GHL Mode'}
            </span>
            <label className="inline-flex items-center gap-2 text-[12.5px] text-white/80 cursor-pointer">
              <input
                type="checkbox"
                checked={simulateAfterHours}
                onChange={(e) => setSimulateAfterHours(e.target.checked)}
                className="accent-[#f0b4c4]"
              />
              Simulate After-Hours
            </label>
            <button type="button" onClick={resetChat} className="btn-ink !py-1.5 !px-3.5 !text-[12px]">
              Reset Chat
            </button>
          </div>
        </div>

        {/* Scripted Conversation Quick Buttons */}
        <div className="mt-5 flex flex-wrap gap-2">
          {SCRIPTED_PROMPTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => void submitMessage(item.prompt, item.forceAfterHours)}
              className="glass-card px-3.5 py-2 text-[12.5px] text-white/90 hover:border-[#f0b4c4]/60 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Transcript */}
          <div className="lg:col-span-2 glass-card p-5 sm:p-6 flex flex-col h-[500px]">
            <div className="flex-1 overflow-y-auto space-y-4 pr-1" aria-live="polite">
              {turns.map((turn) => (
                <div
                  key={turn.id}
                  className={`flex flex-col ${turn.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className="max-w-[88%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed"
                    style={{
                      background:
                        turn.role === 'user'
                          ? 'linear-gradient(180deg, #ffffff 0%, #f6e9ee 100%)'
                          : 'rgba(10, 16, 12, 0.72)',
                      color: turn.role === 'user' ? '#1d1418' : '#ffffff',
                      border: turn.role === 'user' ? 'none' : '1px solid var(--hairline)',
                    }}
                  >
                    {turn.text}
                  </div>
                  {turn.toolCalls && turn.toolCalls.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {turn.toolCalls.map((tc) => (
                        <span
                          key={tc}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/50 text-[#f0b4c4] border border-white/10"
                        >
                          {tc}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {sending && (
                <div className="text-[13px] text-white/60 italic">Assistant is checking KB &amp; tools…</div>
              )}
            </div>

            <form onSubmit={handleFormSubmit} className="mt-4 pt-4 border-t border-white/10 flex gap-2.5">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Friday hours, cleanings, or booking..."
                aria-label="Chat message"
                className="flex-1 rounded-full px-4 py-2.5 text-[14px] bg-black/50 text-white border border-white/15 focus-visible:outline-2 focus-visible:outline-[#f0b4c4] focus-visible:outline-offset-2 focus:border-[#f0b4c4]"
              />
              <button type="submit" disabled={sending} className="btn-pearl !py-2.5 !px-5">
                Send
              </button>
            </form>
          </div>

          {/* Live Session & GHL Handoff Inspector */}
          <aside className="glass-card p-5 sm:p-6 space-y-4 text-[13px]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-white/55">Transcript Outcome</div>
              <div className="mt-1 text-[16px] font-medium text-white font-mono">{session.outcome}</div>
            </div>

            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-white/55">GHL Human-Review Task</div>
              <div className="mt-1 text-white/85 font-mono break-all">
                {session.ghlTaskId ?? 'Created on booking or handoff'}
              </div>
            </div>

            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-white/55">GHL Calendar Booking</div>
              <div className="mt-1 text-white/85 font-mono break-all">
                {session.bookingId ?? 'None yet'}
              </div>
            </div>

            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-white/55">Safety Guardrails</div>
              <ul className="mt-1.5 space-y-1 text-white/70 font-light list-disc list-inside">
                <li>Answers only from approved KB</li>
                <li>Pain / clinical questions → 911 + handoff</li>
                <li>Unknown questions → never invented</li>
                <li>No invented insurance networks or prices</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
