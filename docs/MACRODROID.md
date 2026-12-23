# MacroDroid guide

[MacroDroid](https://play.google.com/store/apps/details?id=com.arlosoft.macrodroid) is an Android automation app. A macro has a **trigger** (when), **actions** (what) and **constraints** (only if). Kissan uses it to turn your phone into an SMS sender. The free version is enough for these two macros.

## Macro 1: send the SMS (required)

1. **Add Macro**, name it `Kissan Send`.
2. **Trigger:** *Webhook (URL)*, identifier `n8n_sms`. Copy the URL. The long code between `trigger.macrodroid.com/` and `/n8n_sms` is your **Device ID**.
3. **Local variables:** add three *String* variables named exactly `phone`, `msg`, `key`. The webhook fills them from the URL.
4. **Action:** *Send SMS*. Number: `{lv=phone}`. Message: `{lv=msg}`. Choose the SIM with your SMS package.
5. **Constraint:** *MacroDroid Variable*, `key` equals the same word as `secretKey` in n8n.
6. Save and enable.

**Test it** by opening this in a browser, using your own details:

```
https://trigger.macrodroid.com/DEVICE_ID/n8n_sms?phone=%2B923001234567&msg=Test&key=SECRET
```

## Macro 2: forward replies (optional)

1. **Trigger:** *SMS Received*, any number.
2. **Action:** *HTTP Request*, method GET, URL = the production URL of the `Incoming SMS` node in n8n.
3. **Query parameters:** `key` = your secret, `from` = the sender number, `text` = the message. Pick the last two from the magic text (`…`) button.

Only numbers already in your sheet, texting a known command, get any response. Other SMS are still forwarded to your n8n, so use a phone or SIM dedicated to Kissan if you receive private messages.

## Keep the phone reliable
- Grant the SMS permissions.
- **Settings → Apps → MacroDroid → Battery → Unrestricted.** Some brands (Xiaomi, Oppo, Vivo, Huawei) also need *Autostart* enabled.
- Keep the phone charged and online.
- The webhook URL changes if MacroDroid is reinstalled or its data is cleared. Update the Device ID in n8n.

## Keep it secret
Anyone with your Device ID and secret key can send SMS from your phone. Never commit either one to GitHub.
