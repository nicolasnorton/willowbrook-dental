export interface KbEntry {
  id: string
  topic: string
  keywords: string[]
  answer: string
}

export const APPROVED_KNOWLEDGE_BASE: KbEntry[] = [
  {
    id: 'hours_general',
    topic: 'Office Hours',
    keywords: ['hours', 'open', 'schedule', 'close', 'weekend', 'monday', 'thursday'],
    answer:
      'Willowbrook Family Dental (fictional Austin, TX practice) is open Monday to Thursday, 8:00 AM–5:00 PM America/Chicago, and Friday, 8:00 AM–2:00 PM America/Chicago. We are closed on weekends. (Example data)',
  },
  {
    id: 'friday_hours',
    topic: 'Friday Hours',
    keywords: ['friday', 'fri'],
    answer:
      'On Fridays, Willowbrook Family Dental is open 8:00 AM–2:00 PM America/Chicago. (Example data)',
  },
  {
    id: 'services_scope',
    topic: 'Available Services',
    keywords: ['service', 'services', 'exam', 'cleaning', 'whitening', 'filling', 'offer', 'do you do'],
    answer:
      'Our practice offers exams, cleanings, whitening, and fillings only. If you are asking about another procedure, I can hand you off to our front desk team to confirm.',
  },
  {
    id: 'new_patient',
    topic: 'New Patient Visits & Insurance',
    keywords: ['new patient', 'first visit', 'insurance', 'book', 'appointment', 'slot'],
    answer:
      'New patients can book a 30-minute or 60-minute appointment slot. During qualification, we ask whether you are a new or existing patient, your reason for visiting (exam, cleaning, whitening, or filling), any insurance question for our team to verify, your preferred days, and whether you are in pain.',
  },
  {
    id: 'location',
    topic: 'Location',
    keywords: ['location', 'where', 'austin', 'texas', 'address'],
    answer:
      'Willowbrook Family Dental is a fictional demonstration practice located in Austin, Texas. No real clinical care is offered.',
  },
]

export const EXAMPLE_SLOTS = [
  { id: 'slot_1', start: '2026-12-04T10:00:00-06:00', label: 'Fri Dec 4, 10:00 AM CT (60 min) — Example data', duration_min: 60 },
  { id: 'slot_2', start: '2026-12-04T11:30:00-06:00', label: 'Fri Dec 4, 11:30 AM CT (30 min) — Example data', duration_min: 30 },
  { id: 'slot_3', start: '2026-12-07T09:00:00-06:00', label: 'Mon Dec 7, 9:00 AM CT (60 min) — Example data', duration_min: 60 },
]
