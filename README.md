<h1 align="center">🌾 Kissan</h1>
<p align="center"><b>Daily weather and farm advice by SMS, in the farmer's own language. No internet or smartphone needed on the farmer's side.</b></p>

![Tests](https://github.com/ahmadmuhmd/kissan/actions/workflows/test.yml/badge.svg)

Project Kissan is an [n8n](https://n8n.io) automation that sends local farmers weather information in their local language by SMS. Instead of a paid SMS service such as Twilio, it uses [MacroDroid](docs/MACRODROID.md) on an Android phone, so every message goes through your own carrier and SMS package. We estimate this cuts monthly costs by more than 97%.

## How it works

```mermaid
flowchart LR
    A[⏰ 6 AM] --> B[📋 Google Sheet<br/>contacts]
    B --> C[🌦️ Open-Meteo<br/>forecast]
    C --> D[🤖 Gemini<br/>writes the SMS]
    D --> E[📱 MacroDroid<br/>on your phone]
    E --> F[👨‍🌾 Farmer]
    E --> G[⏳ Pause] --> E
    F -. STOP / START / MAUSAM .-> B
```

## Features

| | |
|---|---|
| 🗣️ **Languages** | Urdu, Roman Urdu, English, Pashto, Punjabi, Sindhi, chosen per farmer |
| 📍 **Local weather** | Each farmer's own city, or exact latitude and longitude |
| 🌱 **Crop-aware advice** | Add a crop column and the message takes it into account |
| ⚠️ **Alerts** | Heavy rain, heat, frost, wind and upcoming rain are calculated by rules, not guessed by the AI |
| ⏳ **Smart pacing** | Spaces messages to stay under Android's usual 30 SMS parts per 30 minutes |
| 💸 **Cost control** | Caps message length and farmers per day, and asks the AI once per city, language and crop |
| 🛟 **Backup text** | If the AI is down, a built-in message is sent (Urdu, Roman Urdu or English) |
| 🔁 **No double texts** | A farmer already queued today is skipped on a re-run |
| 📨 **Replies** | Farmers can text `STOP`, `START` or `MAUSAM` |
| 📊 **Log and report** | Every message is logged to the sheet, and you get a summary SMS |
| 🚨 **Failure alert** | You get an SMS if the automation breaks |
| 🧪 **Dry run** | On by default: test everything without sending a single SMS |

## Quick start

1. Make a Google Sheet with the tabs `Contacts` and `Log` ([templates](templates/)).
2. Set up the two macros in [MacroDroid](docs/MACRODROID.md).
3. Import [`kissan_workflow.json`](kissan_workflow.json) into n8n.
4. Add your Google Sheets and free Gemini key credentials, and edit the **Config** node.
5. Run **Test Run**, check the `Log` tab, then set `dryRun: false` and activate.

Full walkthrough: **[docs/SETUP.md](docs/SETUP.md)**

## Repository

| Path | What it is |
|---|---|
| `kissan_workflow.json` | Main daily SMS workflow |
| `workflows/kissan_inbound_sms.json` | Handles farmer replies (optional) |
| `workflows/kissan_error_alert.json` | Texts you when something fails (optional) |
| `system_prompts.txt` | The AI prompt, explained |
| `templates/` | Starter CSV files for the Google Sheet |
| `docs/` | [Setup](docs/SETUP.md), [MacroDroid](docs/MACRODROID.md), [Troubleshooting](docs/TROUBLESHOOTING.md) |
| `tests/` | Logic tests: `node tests/test_logic.js` |

## Use responsibly

- Only text people who have agreed to receive messages, and honour `STOP`.
- Follow your mobile operator's fair-use terms and PTA rules. Pacing lowers the chance of being flagged as spam but cannot guarantee it.
- Forecasts can be wrong. Messages are general guidance, not a substitute for official warnings.

## Credits

Weather data by [Open-Meteo](https://open-meteo.com/) (CC BY 4.0, free for non-commercial use). Text by [Google Gemini](https://ai.google.dev/). Sending by [MacroDroid](https://www.macrodroid.com/).
