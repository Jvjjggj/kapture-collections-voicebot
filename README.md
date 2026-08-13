# 🎙️ Kapture Finance — Outbound Voice AI Collections Agent ("Maya")

An automated, highly compliant, voice-first AI Collections Agent built for Kapture Finance. Maya negotiates debt recovery, enforces strict pre-disclosure identity authentication, handles customer hardship/disputes gracefully, and triggers real-time payment workflows.

---

## 🔗 Demo Links

| Resource | Link |
|---|---|
| GitHub Repository | *[add link]* |
| Screen Recording (Demo) | *[add Drive/Loom link]* |
| Published / Deployed Link | N/A — backend tested locally via ngrok tunnel during development; see screen recording for live demo |

---

## 📌 Features & Compliance Highlights

- 🔒 **Zero-Debt Disclosure Policy**: Enforces strict identity verification before disclosing loan details or overdue EMI amounts.
- ⚡ **Low Latency Budget (< 1.2s)**: Optimized speech pipeline leveraging Deepgram Nova-2 STT, OpenAI GPT-4o, and ElevenLabs TTS.
- 🛠️ **Real-Time API Tool Calling**: Triggers tools dynamically for customer verification, promise-to-pay logging, payment link dispatches, and disposition management.
- ⚖️ **Fair Practice Compliance**: Adheres strictly to RBI collection guidelines (Do-Not-Call/DNC handling, respectful non-aggressive tone, hardship routing).

---

## 🏗️ Architecture & Technology Stack

| Layer | Component / Technology |
|---|---|
| Voice Engine / Orchestration | Vapi.ai |
| Speech-to-Text (STT) | Deepgram Nova-2 (en-US / Multi-lingual) |
| Large Language Model (LLM) | OpenAI GPT-4o (Temperature: 0.1) |
| Text-to-Speech (TTS) | ElevenLabs *[specify exact voice/model used, or note Cartesia as fallback]* |
| Webhook / Mock API Server | Node.js + Express.js (Tunneled via ngrok) |

---

## 📁 Project Structure

kapture-collections-voicebot/
├── README.md # Project overview & documentation
├── docs/
│ └── HLD_Document.md # High-Level System Architecture & Design
├── vapi/
│ ├── system_prompt.txt # Production System Prompt for Maya
│ └── tool_definitions.json # Tool Schemas registered in Vapi
├── mock-server/
│ ├── package.json # Node.js dependencies
│ ├── server.js # Webhook backend handling tool calls
│ └── .env.example # Environment variable template
└── tests/
└── test_cases.json # Evaluation matrix and edge case scenarios

---

## 🚀 Quick Start Guide

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd kapture-collections-voicebot
```

### 2. Run the Webhook Server

Navigate to the server directory:
```bash
cd mock-server
```

Install dependencies:
```bash
npm install
```

Set up environment variables:
```bash
cp .env.example .env
# then fill in your API keys / config values
```

Start the server:
```bash
node server.js
```

### 3. Expose your server to the internet using ngrok
```bash
ngrok http 3000
```
Copy the generated `https://<random>.ngrok.io` URL — you'll need it in step 4.

### 4. Set Up the Vapi Assistant

1. Log in to [Vapi.ai](https://vapi.ai) and create a new Assistant.
2. Set the **System Prompt** using the contents of `vapi/system_prompt.txt`.
3. Import the tool schemas from `vapi/tool_definitions.json` into the Assistant's **Functions/Tools** section.
4. For each tool, set the webhook URL to your ngrok URL (e.g. `https://<random>.ngrok.io/tool-name`).
5. Configure the voice pipeline:
   - STT: Deepgram Nova-2
   - LLM: GPT-4o, Temperature 0.1
   - TTS: ElevenLabs (select voice)
6. Save and use Vapi's **Talk to Assistant** feature to test Maya live.

---

## 🧪 Test Scenarios

Full matrix available in `tests/test_cases.json`. Summary of key scenarios:

| Scenario | Expected Behavior |
|---|---|
| Happy Path | Greeting → identity verification → debt disclosure (only post-verification) → promise-to-pay captured → payment link sent → call disposed |
| Already Paid (Edge Case) | Recognizes informal phrasing → calls `mark_disposition` only (no PTP/payment link) → mentions 24–48hr processing window |
| Dispute | Routes to dispute handling branch, no debt disclosure escalation, logs disposition accordingly |
| DNC / Do-Not-Call Request | Immediately respects request, ends call politely, logs disposition |
| Failed Verification | Debt/loan details never disclosed; call redirected or ended per compliance policy |

---

## ⚠️ Known Limitations

- In the **Already Paid** branch, Maya does not always ask the required follow-up ("when and through which mode did you make the payment?") before moving to disposition — a minor deviation from the scripted branch, not a compliance issue.
- Latency budget (<1.2s) is a target based on the configured pipeline; actual latency may vary with network conditions during local/ngrok testing.
- Mock server simulates payment link dispatch and PTP logging; no real payment gateway or CRM integration is connected.
