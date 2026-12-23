# Troubleshooting

| Problem | Fix |
|---|---|
| Log says `QUEUED` but no SMS | `QUEUED` means MacroDroid's server accepted the request, not that the SMS was delivered. Check MacroDroid's system log, the secret key, SMS permission, balance and internet |
| Phone shows "sending a large number of SMS" | Tap Allow, and keep `androidSmsPartsPer30Min` at 30 or lower |
| Log says `NO_WEATHER` | Check the city spelling or add Latitude and Longitude |
| Source says `TEMPLATE` | Gemini failed. Check the Header Auth credential, your quota, and that `geminiModel` is still offered free |
| Nobody gets a message on a second run | Intended: a farmer is messaged once per day |
| Replies do nothing | The inbound workflow must be active, n8n public, and the key must match |
| Sheets node fails | Tabs must be named `Contacts` and `Log`, and `sheetId` must be set |
| Daily report missing | No report is sent during a dry run |
