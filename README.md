# EcoSort AI – Intelligent Waste Segregation Assistant

EcoSort AI is a premium, high-fidelity multimodal web assistant designed to promote proper waste segregation at the source. It helps everyday citizens instantly identify how to dispose of household waste items responsibly, protecting sanitation workers and reducing landfill pollution.

🌐 **Live Demo**: [comfy-scone-2dc97c.netlify.app](https://comfy-scone-2dc97c.netlify.app/)

The project is aligned with the United Nations Sustainable Development Goals:
*   **Goal 11**: Sustainable Cities and Communities
*   **Goal 12**: Responsible Consumption and Production
*   **Goal 13**: Climate Action

---

## 🌟 Core Features

*   **Multimodal Ingestion**:
    *   **Text Ingest**: Type descriptive terms (e.g., "greasy pizza box") for instant matching.
    *   **Image Ingest**: Upload trash files or choose interactive presets to simulate computer vision contours.
    *   **Voice Ingest**: Speak trash names directly using browser-native Speech Recognition (Web Speech API) with automatic simulation backup.
*   **Dual Classification Engines**:
    *   **Local Smart Heuristics**: Immediate lookup against a pre-seeded database matching over 150+ waste items to their disposal guidelines and environmental impact details.
    *   **Live Claude 3.5 Sonnet Integration**: Securely save your Anthropic API key to your browser's local storage to route requests to the live Claude-3.5-Sonnet model for natural language waste queries.
*   **Text-to-Speech (TTS) Feedback**: Automatically speaks the category results aloud for eyes-free operation.
*   **Holographic Pipeline Simulator**: Displays dynamic, animated telemetry logs on the landing page showing OCR scans, RAG retrievals, and classifier output streams.

---

## 🎨 Visual System & UI Aesthetics

EcoSort AI features an **Eco-Luxury Glassmorphic Dark Theme** engineered to look clean and futuristic:
*   **Background**: Radial space glow with deep indigo (`#070913`) and purple canvas highlights.
*   **Frosted Glass Elements**: Cards use high blur backdrop filters, subtle light borders, and soft shadows to float over background gradients.
*   **Glowing Call-to-Actions**: Primary buttons leverage neon transitions and scaling transformations on hover.
*   **Vibrant Bin Color Matrix**:
    *   🟢 **Wet / Organic**: Neon Mint (`#00f5d4`)
    *   🔵 **Dry / Recyclable**: Vibrant Cyan (`#00b4d8`)
    *   🔴 **Hazardous**: Vivid Magenta (`#ff007f`)
    *   🟡 **E-Waste**: Neon Yellow (`#fee440`)
    *   🌸 **Medical / Sanitary**: Electric Orange (`#ff5400`)

---

## 📂 Codebase Architecture

The project consists of clean, decoupled static web files:

```markdown
├── index.html         # Landing page containing CTAs, stats marquee, and holographic log pipeline
├── problem.html       # Visual dashboard exploring sanitation worker hazards, methane fires, and microplastics
├── how-it-works.html  # Interactive overview detailing the 5-step waste AI pipeline
├── classify.html      # Main dual-engine classifier interface (Local Smart lookup vs. Claude API)
├── chatbot.html       # Immersive conversational interface guided by chat bubbles
├── styles.css         # Main stylesheet defining glassmorphic tokens, animations, and responsive layouts
├── chatbot.css        # Stylesheet specifically optimizing chatbot windows and voice overlay ripples
├── app.js             # General page animations, mobile navbar toggling, and terminal simulators
├── chatbot.js         # Conversational feed compiler, local RAG database, and speech transcription routing
└── classifier.js      # Core classification engine, Local DB seeds, and Fetch request handlers for Anthropic API
```

---

## 🚀 Setup & Launching

Because the application is built on native, modern web standards, there are no heavy compile-time requirements:

1.  **Clone or Open the Folder** on your local machine.
2.  **Launch `index.html`** in any modern web browser (Double-click or run a simple local web server like `Live Server` in VS Code or Python's `http.server`).
3.  **To Use Live AI Mode**:
    *   Navigate to the **Waste Classifier** page.
    *   Click **Configure Key** under AI Mode.
    *   Enter your Anthropic API Key (`sk-...`) and click **Save Key**. The key is securely preserved only inside your browser's private local storage.
