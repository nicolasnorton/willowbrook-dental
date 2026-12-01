# Vapi Voice Checklist (Willowbrook Family Dental Demo)

> **Prerequisite:** Only enable Vapi voice after all 5 scripted chat conversations pass. Keep all API keys in `.env` / Supabase secrets—never in chat or git.

## Dashboard Setup Checklist
1. Create a Vapi assistant using `vapi/vapi-assistant.json`.
2. Confirm the **First Message** includes both the fictional-practice disclaimer and the **911** emergency instruction.
3. Attach the 5 tool definitions (`search_kb`, `qualify_lead`, `check_calendar`, `book_appointment`, `escalate_to_human`) pointing to your deployed Supabase Edge Function URL (`https://<PROJECT_REF>.supabase.co/functions/v1/willowbrook-chat`).
4. Set `VAPI_API_KEY`, `VAPI_PHONE_NUMBER_ID`, and `VAPI_WEBHOOK_SECRET` in your local `.env` and Supabase Edge Function secrets.
5. Assign a Vapi US phone number and test:
   - Friday hours lookup
   - New-patient cleaning booking
   - Tooth-pain forced handoff + 911 instruction
   - Out-of-scope question (must not invent)
