# Changelog

## 2.0.0 - 2026-12-24

### Fixed
- All messages were sent at once, with no pause between farmers.
- The SMS text was read from the contact row instead of the AI output, so it could be empty.
- Daily high and low came from the current weather reading, not the day's forecast.

### Added
- Gemini in place of Groq, with a backup message if it fails.
- Open-Meteo forecast (no API key) with rain, heat, frost and wind alerts.
- Per-farmer city, language and crop.
- Dry run, send log, daily report, duplicate protection and pacing.
- Reply commands, failure alert, documentation and tests.
