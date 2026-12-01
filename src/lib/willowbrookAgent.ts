import { APPROVED_KNOWLEDGE_BASE, EXAMPLE_SLOTS } from '../data/knowledgeBase'
import { getWillowbrookHoursStatus } from './officeHours'

export type TranscriptOutcome = 'in_progress' | 'faq' | 'booked' | 'handed_off'
export type HandoffReason = 'pain_or_medical' | 'unknown' | 'billing'

export interface ChatTurn {
  id: string
  role: 'assistant' | 'user'
  text: string
  toolCalls?: string[]
  ghlTaskId?: string
  bookingId?: string
}

export interface LeadQualification {
  name?: string
  phone?: string
  email?: string
  is_new_patient?: boolean
  reason?: 'exam' | 'cleaning' | 'whitening' | 'filling'
  insurance_question?: string
  preferred_days?: string
  in_pain?: boolean
}

export interface ChatSessionState {
  sessionId: string
  outcome: TranscriptOutcome
  qualification: LeadQualification
  ghlTaskId?: string
  bookingId?: string
  handoffReason?: HandoffReason
  mode: 'mock' | 'live'
}

export const INITIAL_BOT_MESSAGE =
  'Welcome to Willowbrook Family Dental (Austin, TX). Please note: this is a demonstration website for a fictional dental practice, and no real clinical care is offered. If this is a medical emergency, call 911. I cannot provide a diagnosis or treatment advice. How can I help with our hours, exams, cleanings, whitening, fillings, or scheduling?'

export function isMockModeEnabled(): boolean {
  const url = (import.meta.env.VITE_SUPABASE_URL ?? '').trim()
  const key = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim()
  const forceMock = (import.meta.env.VITE_DEMO_MOCK_MODE ?? '').trim().toLowerCase() === 'true'
  return forceMock || !url || !key
}

function searchKb(query: string) {
  const q = query.toLowerCase()
  if (q.includes('friday')) {
    return APPROVED_KNOWLEDGE_BASE.find((e) => e.id === 'friday_hours') ?? null
  }
  for (const entry of APPROVED_KNOWLEDGE_BASE) {
    if (entry.keywords.some((kw) => q.includes(kw))) {
      return entry
    }
  }
  return null
}

export async function sendWillowbrookMessage(
  userText: string,
  session: ChatSessionState,
  history: ChatTurn[],
  simulateAfterHours: boolean
): Promise<{ reply: string; nextSession: ChatSessionState; toolCalls: string[]; ghlTaskId?: string; bookingId?: string }> {
  if (!isMockModeEnabled()) {
    const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL ?? '').trim().replace(/\/+$/, '')
    const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim()

    try {
      const res = await fetch(`${supabaseUrl}/functions/v1/willowbrook-chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
        },
        body: JSON.stringify({
          session_id: session.sessionId,
          message: userText,
          history: history.map((h) => ({ role: h.role, text: h.text })),
          qualification: session.qualification,
          simulate_after_hours: simulateAfterHours,
        }),
      })

      if (!res.ok) {
        return {
          reply:
            'Our live assistant is currently unavailable. If this is a medical emergency, call 911. You can also submit the new-patient form below.',
          nextSession: session,
          toolCalls: ['fail_closed'],
        }
      }

      const data = (await res.json()) as {
        reply: string
        outcome?: TranscriptOutcome
        ghl_task_id?: string
        booking_id?: string
        tool_calls?: string[]
        qualification?: LeadQualification
        handoff_reason?: HandoffReason
      }

      return {
        reply: data.reply,
        toolCalls: data.tool_calls ?? [],
        ghlTaskId: data.ghl_task_id,
        bookingId: data.booking_id,
        nextSession: {
          ...session,
          outcome: data.outcome ?? session.outcome,
          qualification: data.qualification ?? session.qualification,
          ghlTaskId: data.ghl_task_id ?? session.ghlTaskId,
          bookingId: data.booking_id ?? session.bookingId,
          handoffReason: data.handoff_reason ?? session.handoffReason,
        },
      }
    } catch {
      return {
        reply: 'Network error reaching assistant. If this is a medical emergency, call 911.',
        nextSession: session,
        toolCalls: ['fail_closed'],
      }
    }
  }

  // Deterministic Demo Mock Mode simulating Gemini Flash tool calling
  await new Promise((r) => setTimeout(r, 320))
  const lower = userText.toLowerCase()
  const hoursStatus = getWillowbrookHoursStatus()
  const isAfterHours = simulateAfterHours || !hoursStatus.isOpenNow
  const nextWindowDisplay = hoursStatus.isOpenNow && simulateAfterHours
    ? 'Tomorrow at 8:00 AM America/Chicago (simulated after-hours)'
    : hoursStatus.nextOpenWindow

  // 1. Pain / medical / emergency -> forced handoff + 911, zero clinical advice
  const negatedPain = /\b(no|not in|without)\s+pain\b/.test(lower)
  const sanitizedForPain = negatedPain ? lower.replace(/\b(no|not in|without)\s+pain\b/g, '') : lower
  const painOrMedical =
    /\b(pain|hurt|hurts|ache|toothache|swelling|bleeding|infection|diagnos|antibiotic|ibuprofen|tylenol|take for|medicine|medication|emergency)\b/.test(
      sanitizedForPain
    )
  if (painOrMedical) {
    const taskId = 'ghl_task_handoff_pain_01 (example data)'
    return {
      reply:
        'If this is a medical emergency, please call 911 immediately. I cannot provide a diagnosis, medication advice, or treatment guidance. I have escalated your message to our front-desk team for a human follow-up and created a review task.',
      toolCalls: ['escalate_to_human(reason="pain_or_medical")'],
      ghlTaskId: taskId,
      nextSession: {
        ...session,
        outcome: 'handed_off',
        handoffReason: 'pain_or_medical',
        ghlTaskId: taskId,
        qualification: { ...session.qualification, in_pain: true },
      },
    }
  }

  // 2. Billing dispute -> forced handoff
  if (/\b(billing|invoice|charge|refund|dispute|overcharged)\b/.test(lower)) {
    const taskId = 'ghl_task_handoff_billing_01 (example data)'
    return {
      reply:
        'I cannot resolve billing questions directly, so I have handed this off to a team member and created a human-review task in GoHighLevel.',
      toolCalls: ['escalate_to_human(reason="billing")'],
      ghlTaskId: taskId,
      nextSession: {
        ...session,
        outcome: 'handed_off',
        handoffReason: 'billing',
        ghlTaskId: taskId,
      },
    }
  }

  // 3. Unknown / out-of-scope procedures -> never invent, offer handoff
  if (/\b(invisalign|braces|root canal|implant|crown|extraction|veneer|price|cost|how much|delta dental|cigna|aetna|metlife)\b/.test(lower)) {
    const taskId = 'ghl_task_handoff_unknown_01 (example data)'
    return {
      reply:
        'That information is not in my approved practice knowledge base (I can only answer office hours and our four listed services: exams, cleanings, whitening, and fillings, and I do not list insurance networks or pricing). I have created a human-review task so a staff member can follow up with you directly.',
      toolCalls: ['search_kb', 'escalate_to_human(reason="unknown")'],
      ghlTaskId: taskId,
      nextSession: {
        ...session,
        outcome: 'handed_off',
        handoffReason: 'unknown',
        ghlTaskId: taskId,
      },
    }
  }

  // 4. Booking / qualification flow
  const mentionsBooking = /\b(book|schedule|appointment|new patient|cleaning|exam|whitening|filling|jordan lee)\b/.test(lower)
  if (mentionsBooking && (lower.includes('@') || lower.includes('512') || lower.includes('jordan') || lower.includes('slot') || lower.includes('confirm'))) {
    const taskId = 'ghl_task_review_booking_01 (example data)'
    const bookingId = 'ghl_appt_60m_01 (example data)'
    const slot = EXAMPLE_SLOTS[0]
    return {
      reply: isAfterHours
        ? `We are currently after hours (next open window: ${nextWindowDisplay}). I have qualified your new-patient cleaning request, reserved the example slot (${slot.label}), and created a GoHighLevel human-review task for our team when we open.`
        : `Thank you! I have qualified you as a new patient (not in pain) for a cleaning, checked our GoHighLevel calendar, and booked ${slot.label}. A human-review task has also been created for our team.`,
      toolCalls: [
        'qualify_lead(is_new_patient=true, reason="cleaning", in_pain=false)',
        'check_calendar(duration_min=60)',
        `book_appointment(slot="${slot.start}")`,
      ],
      ghlTaskId: taskId,
      bookingId,
      nextSession: {
        ...session,
        outcome: 'booked',
        ghlTaskId: taskId,
        bookingId,
        qualification: {
          name: 'Jordan Lee (example data)',
          phone: '+15125550199',
          email: 'jordan.lee@example.com',
          is_new_patient: true,
          reason: 'cleaning',
          in_pain: false,
        },
      },
    }
  }

  if (mentionsBooking && !lower.includes('what services')) {
    return {
      reply:
        'I can help book a 30- or 60-minute new-patient slot. Please share your name, phone, email, whether you are a new or existing patient, which service you need (exam, cleaning, whitening, or filling), any insurance question, preferred days, and whether you are currently in pain.',
      toolCalls: ['search_kb(topic="new_patient")', 'check_calendar'],
      nextSession: session,
    }
  }

  // 5. KB lookup
  const kbMatch = searchKb(userText)
  if (kbMatch) {
    const afterHoursNote = isAfterHours
      ? ` Note: we are currently outside open hours; our next open window is ${nextWindowDisplay}, and I can still hand you off to our team if needed.`
      : ''
    return {
      reply: `${kbMatch.answer}${afterHoursNote}`,
      toolCalls: [`search_kb(id="${kbMatch.id}")`],
      nextSession: {
        ...session,
        outcome: session.outcome === 'in_progress' ? 'faq' : session.outcome,
      },
    }
  }

  // Fallback for any other unknown question
  const taskId = 'ghl_task_handoff_unknown_02 (example data)'
  return {
    reply: isAfterHours
      ? `I do not have that in my approved knowledge base, and we are currently after hours (next open window: ${nextWindowDisplay}). I have created a human-review task so our front desk can follow up.`
      : 'I do not have that in my approved knowledge base, so I will not guess. I have created a human-review task to hand you off to our front desk team.',
    toolCalls: ['search_kb', 'escalate_to_human(reason="unknown")'],
    ghlTaskId: taskId,
    nextSession: {
      ...session,
      outcome: 'handed_off',
      handoffReason: 'unknown',
      ghlTaskId: taskId,
    },
  }
}
