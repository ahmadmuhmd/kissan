# kissan
Project Kissan is an n8n automation that automatically sends weather information in local language to local farmers with no internet access via an SMS. We have integrated Macrodroid via a webhook URL with n8n to cut on the costs by saving us more than 97% monthly. Therefore, it is not like any other messaging automation using expensive apps like Twilio etc. 

 ## 📂 Repository Contents
* `kissan_workflow.json` - Complete automation workflow export.
* `system_prompts.pdf` - System prompts and instructions used in the LLM nodes.

## 🚀 How to Import
1. Download `kissan_workflow.json`.
2. Open your automation engine (e.g., n8n: Workflows -> Import from File).
3. Add your respective API keys (OpenAI, WhatsApp/SMS API, etc.) to the credentials section. Gemini is recommended if you wish to have a generous amount of free calls.
