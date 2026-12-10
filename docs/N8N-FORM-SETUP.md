# Contact Form → n8n

The meeting request form is a normal HTML form that POSTs (`application/x-www-form-urlencoded`)
to an **n8n Webhook**. Because it's a full-page form post (not JavaScript), no CORS setup is needed.

## Fields the workflow receives (in `body`)

| Field | Notes |
|---|---|
| `first_name`, `last_name`, `email` | required |
| `phone` | optional |
| `business_type`, `area_of_interest`, `plan_status` | required selects |
| `meeting_place`, `preferred_time` | radio choices |
| `message` | required, up to 3,000 characters |
| `consent` | `yes` when the consent box is ticked |
| `form_name` | `consultation` |
| `business` | `Dogwood Reach` |
| `site` | the website address |
| `redirect_to` | the website's `/thank-you/` page |
| `company_website` | **honeypot**: real visitors leave it empty; bots often fill it |

## Build the workflow

1. **Webhook** node
   - HTTP Method: **POST**
   - Path: e.g. `dogwood-reach-meeting`
   - Respond: **Using 'Respond to Webhook' Node**
2. **IF** node: continue only when `{{ $json.body.company_website }}` **is empty** (drops spam).
3. **Your action(s)** on the "true" branch, for example:
   - **Gmail / Send Email**: subject `New meeting request — {{ $json.body.first_name }} {{ $json.body.last_name }}`,
     body listing the fields above. Set Reply-To to `{{ $json.body.email }}`.
   - and/or **Google Sheets → Append row**, a CRM node, Slack, etc.
4. **Respond to Webhook** node (connect it after your actions, and also to the IF "false" branch so bots get the same response)
   - Respond With: **Redirect**
   - Redirect URL: `{{ $('Webhook').item.json.body.redirect_to }}`
     (or type the thank-you URL directly)
5. **Activate** the workflow and copy the **Production URL** from the Webhook node
   (it contains `/webhook/`, not `/webhook-test/`).

## Connect the website

Put the production URL in `site.config.mjs`:

```js
form: { name: 'consultation', provider: 'n8n', webhookUrl: 'https://YOUR-N8N-HOST/webhook/dogwood-reach-meeting' },
```

Commit and push. The build adds the n8n host to the Content-Security-Policy `form-action`
allowlist in `_headers` automatically and removes the "not connected yet" notice.

## Test

Submit the form on the live site. You should land on `/thank-you/` and see the execution in
n8n's **Executions** list. If the browser shows n8n's JSON instead of the thank-you page, the
Webhook node isn't set to respond via the Respond to Webhook node, or that node isn't set to Redirect.

## Clarity Session — live available times

The booking calendar can show real open times from the n8n workflow
**"Check Slots GHL"** (Webhook node, POST, path `get-slots-ghl`; it reads the
GoHighLevel calendar's free slots).

1. Activate the workflow and copy the Webhook node's **Production URL**
   (`https://<your-n8n-host>/webhook/get-slots-ghl`).
2. Put it in `site.config.mjs` → `session.slotsWebhookUrl`, then build and deploy.
   The build adds its origin to the page's Content-Security-Policy (`connect-src`).

**Which days are clickable.** When the calendar opens a month, the page asks
for that month in two half-month POSTs:
`{ "from_time": "2026-12-01T00:00:00-05:00", "to_time": "2026-12-15T23:59:59-05:00", "month": "2026-12", "timezone": "America/New_York" }`.
If the reply includes `slotsByDate` (`{ "2026-12-14": ["9:00 AM", …], … }`), only
days with openings are enabled and their times come straight from that data.
If the reply has no `slotsByDate` (older workflow), every weekday stays
clickable and times are fetched per day as below.

**Per-day lookup (older workflow).** When a visitor picks a day, the page POSTs
`{ "from_time": "…T00:00:00-05:00", "to_time": "…T23:59:59-05:00", "date": "2026-12-16", "timezone": "America/New_York" }`
and shows `availableSlots` (sorted, duplicates removed).
No times → "No open times this day". Error → "couldn't load times, please call".
Until `slotsWebhookUrl` is set, the calendar shows fixed weekday times.

**Workflow changes needed for per-day availability** (backward compatible —
other pages that call the same webhook keep getting `availableSlots`):
- "Get GHL Free Slots" → `timezone` query value:
  `{{ $json.body.timezone || 'America/Chicago' }}` (the site sends `America/New_York`).
- "Reshape Slots" Code node: group slots by the date in each slot's timestamp and
  return `{ availableSlots, slotsByDate, availableDays }`, keeping only `body.date`
  (one day) or `body.month` (one month). This also removes the extra slots the
  ±3-hour padding pulls in from neighbouring days.
- The Webhook node must allow the site's origin (CORS "Allowed Origins": `*` or the site URL).
