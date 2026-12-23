# Setup

## What you need
- n8n (self-hosted or n8n Cloud)
- An Android phone with a SIM, an SMS package, internet and MacroDroid
- A Google account
- A free Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

No weather API key is needed.

## 1. Google Sheet
Create a spreadsheet with two tabs named exactly `Contacts` and `Log`. Import `templates/contacts.csv` and `templates/log.csv` into them.

| Column | Required | Example | Notes |
|---|---|---|---|
| Name | no | Aslam | For your records only |
| Phone | **yes** | 03001234567 | `+92…`, `92…` and `03…` all work. Format the column as plain text |
| City | no | Mardan | Blank uses `defaultCity` |
| Language | no | ur | `ur`, `roman-ur`, `en`, `ps`, `pa`, `sd` |
| Crop | no | wheat | Tailors the advice |
| Active | no | yes | `no` stops messages |
| Latitude, Longitude | no | 34.19, 72.04 | Use for villages the city search cannot find |

Replace the example rows with real contacts who agreed to receive messages.

## 2. MacroDroid
Follow [MACRODROID.md](MACRODROID.md) and note your **Device ID**.

## 3. Import into n8n
1. **Workflows → Import from File →** `kissan_workflow.json`.
2. Open the **Config** node and set `sheetId`, `macrodroidDeviceId`, `secretKey`, `adminPhone` and `defaultCity`.
3. On the three Google Sheets nodes, select your Google Sheets credential.
4. On the **Gemini** node, create a **Header Auth** credential. Name: `x-goog-api-key`. Value: your API key.

## 4. Test
1. Leave `dryRun: true` and run **Test Run**. No SMS is sent.
2. Check the `Log` tab and read the messages.
3. Put only your own number in `Contacts`, set `dryRun: false`, and run again.
4. When it arrives correctly, add your contacts and switch the workflow to **Active**.

## 5. Optional workflows
**Failure alert:** import `workflows/kissan_error_alert.json`, edit its Config node, then in the main workflow open **Settings → Error workflow** and choose it.

**Farmer replies:** import `workflows/kissan_inbound_sms.json`, edit its Config node, select the Sheets credential, activate it, and add the second MacroDroid macro. Your n8n must be reachable from the internet.

## Cost and timing
Urdu script fits about 70 characters in one SMS and 67 per part in longer ones, so a 200 character message is billed as 3 SMS. Roman Urdu and English fit about 153 per part.

At Android's usual limit, 3-part messages go out at about 10 farmers every 30 minutes, so 100 farmers take about 5 hours. To go faster and cheaper, use `roman-ur` where farmers can read it, or set `maxSmsParts: 2`.

## Privacy
The AI receives only the place, crop, language and forecast, never names or phone numbers. Google may use free-tier requests to improve its products.
