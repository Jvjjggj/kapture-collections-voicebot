# 🎙️ Kapture Finance — Outbound Voice AI Collections Agent ("Maya")

An automated, highly compliant, voice-first AI Collections Agent built for **Kapture Finance**. Maya negotiates debt recovery, enforces strict pre-disclosure identity authentication, handles customer hardship/disputes gracefully, and triggers real-time payment workflows.

---

## 📌 Features & Compliance Highlights

- 🔒 **Zero-Debt Disclosure Policy:** Enforces strict identity verification before disclosing loan details or overdue EMI amounts.
- ⚡ **Low Latency Budget ($<1.2\text{s}$):** Optimized speech pipeline leveraging Deepgram Nova-2 STT, OpenAI GPT-4o, and ElevenLabs TTS.
- 🛠️ **Real-Time API Tool Calling:** Triggers tools dynamically for customer verification, promise-to-pay logging, payment link dispatches, and disposition management.
- ⚖️ **Fair Practice Compliance:** Adheres strictly to RBI collection guidelines (Do-Not-Call/DNC handling, respectful non-aggressive tone, hardship routing).

---

## 🏗️ Architecture & Technology Stack

| Layer | Component / Technology |
| :--- | :--- |
| **Voice Engine / Orchestration** | [Vapi.ai](https://vapi.ai) |
| **Speech-to-Text (STT)** | Deepgram Nova-2 (`en-US` / Multi-lingual) |
| **Large Language Model (LLM)** | OpenAI `gpt-4o` (Temperature: `0.1`) |
| **Text-to-Speech (TTS)** | ElevenLabs / Cartesia |
| **Webhook / Mock API Server** | Node.js + Express.js (Tunneled via `ngrok`) |

---

## 📁 Project Structure

```text
kapture-collections-voicebot/
├── README.md                   # Project overview & documentation
├── docs/
│   └── HLD_Document.md         # High-Level System Architecture & Design
├── vapi/
│   ├── system_prompt.txt       # Production System Prompt for Maya
│   └── tool_definitions.json   # Tool Schemas registered in Vapi
├── mock-server/
│   ├── package.json            # Node.js dependencies
│   └── server.js               # Webhook backend handling tool calls
└── tests/
    └── test_cases.json         # Evaluation matrix and edge case scenarios


🚀 Quick Start Guide
1. Run the Webhook Server
Navigate to the server directory:
        cd mock-server
2. Install dependencies and start the Node.js server:
        npm install
        node server.js
3. Expose your server to the internet using ngrok:
        ngrok http 3000
