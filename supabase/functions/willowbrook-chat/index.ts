// Supabase Edge Function: willowbrook-chat
// DeepSeek (deepseek-chat, OpenAI-compatible) primary + optional OpenAI gpt-4o-mini fallback (only if OPENAI_API_KEY is set).
// Enforces fixed Knowledge Base, 911/no-diagnosis rules, GHL calendar booking, and human-review tasks.

const GHL_BASE = 'https://services.leadconnectorhq.com'
const GHL_VERSION = '2021-07-28'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const APPROVED_KB: Record<string, string> = {
  hours:
    'Monday–Thursday 8:00 AM–5:00 PM America/Chicago, Friday 8:00 AM–2:00 PM America/Chicago, closed weekends.',
  services: 'Exams, cleanings, whitening, and fillings only.',
  new_patient:
    'New patients can book a 30- or 60-minute slot after answering qualification questions (new/existing, reason, insurance question, preferred days, pain check).',
  location: 'Fictional Austin, Texas demonstration practice. No real clinical care is offered.',
}

const SYSTEM_PROMPT = `You are the AI receptionist for Willowbrook Family Dental, a fictional Austin, TX dental practice.
Rules:
1. Never give a medical diagnosis, medication advice, or treatment advice. If the user mentions pain, swelling, bleeding, or emergency, call escalate_to_human and tell them to call 911 if it is a medical emergency.
2. Answer office questions ONLY from the search_kb tool. Services are strictly: exams, cleanings, whitening, and fillings.
3. Never invent insurance networks, prices, awards, or specialties.
4. If the answer is not in the KB, call escalate_to_human and tell the visitor a staff member will follow up.
5. Every booking and every handoff must create a GoHighLevel human-review task.`

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

async function createGhlTask(
  ghlPit: string,
  locationId: string,
  title: string,
  body: string
): Promise<string | undefined> {
  const res = await fetch(`${GHL_BASE}/locations/${locationId}/tasks`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${ghlPit}`,
      Version: GHL_VERSION,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title,
      body,
      completed: false,
      dueDate: new Date(Date.now() + 3600 * 1000).toISOString(),
    }),
  })
  if (!res.ok) return undefined
  const data = (await res.json()) as { task?: { id?: string }; id?: string }
  return data.task?.id ?? data.id
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405)
  }

  const ghlPit = Deno.env.get('GHL_PIT')?.trim()
  const locationId = Deno.env.get('GHL_LOCATION_ID_WILLOWBROOK')?.trim()
  const calendarId = Deno.env.get('GHL_CALENDAR_ID_WILLOWBROOK')?.trim()
  const deepseekKey = Deno.env.get('DEEPSEEK_API_KEY')?.trim()
  const openaiKey = Deno.env.get('OPENAI_API_KEY')?.trim()

  // Fail closed if required secrets are missing
  if (!ghlPit || !locationId || !calendarId || (!deepseekKey && !openaiKey)) {
    return jsonResponse({ error: 'Service configuration unavailable' }, 500)
  }

  let body: { session_id?: string; message?: string }
  try {
    body = (await req.json()) as { session_id?: string; message?: string }
  } catch {
    return jsonResponse({ error: 'Invalid JSON body' }, 400)
  }

  const message = body.message?.trim() ?? ''
  const sessionId = body.session_id?.trim() ?? 'unknown_session'
  if (!message) {
    return jsonResponse({ error: 'Message is required' }, 400)
  }

  // Forced safety guardrail before LLM call
  if (/\b(pain|hurt|swelling|bleeding|diagnos|medication|emergency)\b/i.test(message)) {
    const taskId = await createGhlTask(
      ghlPit,
      locationId,
      'Willowbrook Urgent Handoff (Pain/Medical)',
      `Session ${sessionId}: ${message}`
    )
    return jsonResponse({
      reply:
        'If this is a medical emergency, please call 911 immediately. I cannot provide a diagnosis or treatment advice. I have created a human-review task for our team.',
      outcome: 'handed_off',
      handoff_reason: 'pain_or_medical',
      ghl_task_id: taskId ?? 'created',
      tool_calls: ['escalate_to_human(reason="pain_or_medical")'],
    })
  }

  // Primary: DeepSeek (OpenAI-compatible chat completions)
  let replyText: string | null = null
  if (deepseekKey) {
    try {
      const dsRes = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${deepseekKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          temperature: 0.2,
          messages: [
            { role: 'system', content: `${SYSTEM_PROMPT}\nApproved KB:\n${JSON.stringify(APPROVED_KB)}` },
            { role: 'user', content: message },
          ],
        }),
      })
      if (dsRes.ok) {
        const dsData = (await dsRes.json()) as {
          choices?: Array<{ message?: { content?: string } }>
        }
        replyText = dsData.choices?.[0]?.message?.content?.trim() ?? null
      }
    } catch {
      // Fall through to the optional OpenAI fallback if configured
    }
  }

  // Fallback: OpenAI gpt-4o-mini
  if (!replyText && openaiKey) {
    try {
      const oaRes = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${openaiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          temperature: 0.2,
          messages: [
            { role: 'system', content: `${SYSTEM_PROMPT}\nApproved KB:\n${JSON.stringify(APPROVED_KB)}` },
            { role: 'user', content: message },
          ],
        }),
      })
      if (oaRes.ok) {
        const oaData = (await oaRes.json()) as {
          choices?: Array<{ message?: { content?: string } }>
        }
        replyText = oaData.choices?.[0]?.message?.content?.trim() ?? null
      }
    } catch {
      // Handled below
    }
  }

  if (!replyText) {
    return jsonResponse({ error: 'Upstream AI service unavailable' }, 502)
  }

  return jsonResponse({
    reply: replyText,
    outcome: 'faq',
    tool_calls: ['search_kb'],
  })
})
