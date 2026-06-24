// EcoSort AI Chatbot Interface Script
// Handles Chat Feed, Ingestions (Text, Image Upload, Voice Speech), RAG Rules Knowledge Base

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. RAG Knowledge Base Seed ---
  const chatbotKnowledgeBase = {
    // Wet/Organic waste
    "vegetable peels": {
      category: "Wet/Organic",
      instructions: "Place directly in the Green organic waste bin. Make sure to remove any plastic tags or wrappers.",
      why: "Organic materials decompose naturally and can be composted into nutrient-rich compost, preventing methane generation in landfills."
    },
    "food scraps": {
      category: "Wet/Organic",
      instructions: "Drain excess liquids and discard in the Green organic waste bin.",
      why: "Decomposes cleanly. Composting food waste recycles organic nutrients back into agrarian soils."
    },
    "coconut shells": {
      category: "Wet/Organic",
      instructions: "Place in the Green compost bin. Can also be repurposed for burning, crafting, or garden mulch.",
      why: "Takes a longer time to decompose but is fully natural and biodegradable."
    },

    // Dry/Recyclable
    "paper": {
      category: "Dry/Recyclable",
      instructions: "Keep it dry, stack neatly, and discard in the Blue recycling bin.",
      why: "Recycling paper conserves forestry resources, consumes less energy, and reduces paper mill water pollution."
    },
    "cardboard": {
      category: "Dry/Recyclable",
      instructions: "Remove plastic shipping tape and staples, flatten the box, and discard in the Blue bin.",
      why: "Flattening boxes saves container volume. Recycled wood fibers are re-pulped to make fresh packaging."
    },
    "clean plastic bottles": {
      category: "Dry/Recyclable",
      instructions: "Empty liquid, rinse out sticky residues, crush flat to save space, screw cap back on, and throw in the Blue bin.",
      why: "Clean PET bottles are shredded and recycled into polyester yarns, textiles, and new containers."
    },
    "plastic bottle": {
      category: "Dry/Recyclable",
      instructions: "Empty, rinse, crush flat, and place in the Blue recycling bin.",
      why: "Prevents plastics from breaking down into microplastics that pollute ocean food webs."
    },

    // E-waste
    "chargers": {
      category: "E-waste",
      instructions: "Bundle wires neatly. Place in the Yellow E-waste collection bin or drop at local electronics stores.",
      why: "Contains valuable copper core wires that are easily recyclable, but cause blockages in standard plastic sorters."
    },
    "charger": {
      category: "E-waste",
      instructions: "Wrap wires neatly. Place in the Yellow E-waste collection bin.",
      why: "Prevents toxic flame retardants from leaking into landfill soils."
    },
    "batteries": {
      category: "E-waste",
      instructions: "Isolate positive/negative terminals with electrical tape. Store in dry container and dispose in the Yellow E-waste bin.",
      why: "Heavy metals like lead, mercury, and cadmium leak if casings corrode, polluting drinking water tables."
    },
    "battery": {
      category: "E-waste",
      instructions: "Cover terminals with tape. Discard in the Yellow E-waste bin.",
      why: "Lithium cells under compaction in garbage trucks can rupture and ignite massive landfill fires."
    },
    "old phones": {
      category: "E-waste",
      instructions: "Back up data, wipe personal details, and place in the Yellow E-waste collection bin.",
      why: "Reclaims precious metals like gold, cobalt, and copper while containing toxic mercury in safe facilities."
    },
    "old phone": {
      category: "E-waste",
      instructions: "Wipe data, remove battery if separate, and place in the Yellow E-waste bin.",
      why: "Electronics represent the fastest-growing waste stream; recycling prevents heavy metal contamination."
    },

    // Hazardous
    "broken glass": {
      category: "Hazardous",
      instructions: "Wrap securely in multiple layers of old newspaper, label it 'Danger: Sharp Glass', and place in the Red Hazardous bin.",
      why: "Loose glass shards pose severe laceration risks to municipal sanitation staff and collection workers."
    },
    "expired medicine strips": {
      category: "Hazardous",
      instructions: "Keep inside original blister packaging. Place in the Red Hazardous bin. Never flush down drains.",
      why: "Composite foil-plastic packaging cannot be separated. Direct incineration avoids chemical contamination."
    },
    "paint cans": {
      category: "Hazardous",
      instructions: "Let any remaining paint dry completely. Seal lid tightly and drop off at the Red Hazardous bin.",
      why: "Liquid paints contain heavy metals and chemical solvents that seep into subterranean water tables."
    },
    "paint can": {
      category: "Hazardous",
      instructions: "Allow paint to solidify, seal lid, and dispose in the Red Hazardous bin.",
      why: "Protects local biodiversity and prevents chemical contamination of soils."
    },

    // Biomedical
    "used bandages": {
      category: "Biomedical",
      instructions: "Wrap securely in a newspaper wrapper, mark with a red dot/label, and throw in the Pink Sanitary/Medical bin.",
      why: "Soiled bandages contain blood pathogens. They require isolated, bio-medical incineration."
    },
    "used bandage": {
      category: "Biomedical",
      instructions: "Wrap in a paper wrapper and discard in the Pink Sanitary/Medical bin.",
      why: "Isolates clinical pathogens, preventing disease transmission among waste handlers."
    },
    "syringes": {
      category: "Biomedical",
      instructions: "Puncture needle using safe cutters if available. Place in a puncture-proof container, label clearly, and discard in the Pink bin.",
      why: "Sanitation workers risk needle-stick injuries and transmission of hepatitis, HIV, and other pathogens."
    },
    "syringe": {
      category: "Biomedical",
      instructions: "Dispose in a puncture-proof container, then place in the Pink Medical/Sanitary bin.",
      why: "Sharps represent high physical injury hazard. Safe containment is mandatory."
    },

    // Non-recyclable/Landfill
    "pizza boxes": {
      category: "Non-recyclable/Landfill",
      instructions: "Cut off grease-free cardboard to recycle in the Blue bin. Place grease-stained sections in the Green Organic bin (if composting) or general bin.",
      why: "Cheese grease and food oils ruin paper pulp batches during recycling, causing entire recycling runs to fail."
    },
    "pizza box": {
      category: "Non-recyclable/Landfill",
      instructions: "Discard greasy cardboard segments in organic wet waste or landfill waste. Clean parts can be recycled.",
      why: "Food residues attract pests and corrupt paper recycling machinery."
    },
    "styrofoam": {
      category: "Non-recyclable/Landfill",
      instructions: "Bag securely to prevent breakage and dispose in the landfill waste bin.",
      why: "Styrofoam is expanded polystyrene. It does not decay, breaks easily into wind-blown trash, and is highly expensive to recycle."
    }
  };

  // --- 2. DOM Selection ---
  const chatMessagesFeed = document.getElementById('chat-messages-feed');
  const chatTextInput = document.getElementById('chat-text-input');
  const btnChatSend = document.getElementById('btn-chat-send');
  
  // Voice Controls
  const btnChatMic = document.getElementById('btn-chat-mic');
  const chatVoiceOverlay = document.getElementById('chat-voice-overlay');
  const voiceOverlayStatus = document.getElementById('voice-overlay-status');
  const voiceOverlayTranscript = document.getElementById('voice-overlay-transcript');
  const voiceOverlayCloseBtn = document.getElementById('voice-overlay-close-btn');

  // Camera / File Controls
  const btnChatCamera = document.getElementById('btn-chat-camera');
  const chatFileInput = document.getElementById('chat-file-input');
  const imagePreviewBar = document.getElementById('image-preview-bar');
  const selectedImageTag = document.getElementById('selected-image-tag');
  const removePreviewBtn = document.getElementById('remove-preview-btn');

  let pendingFile = null;

  // --- 3. Event Listeners ---

  // Text Send Click
  btnChatSend.addEventListener('click', handleUserSendMessage);

  // Text Send Enter key
  chatTextInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleUserSendMessage();
    }
  });

  // Image Upload Trigger
  btnChatCamera.addEventListener('click', () => {
    chatFileInput.click();
  });

  chatFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      pendingFile = file;
      const reader = new FileReader();
      reader.onload = (event) => {
        selectedImageTag.src = event.target.result;
        imagePreviewBar.style.display = 'flex';
        chatTextInput.placeholder = `Describe uploaded photo: ${file.name}`;
      };
      reader.readAsDataURL(file);
    }
  });

  // Remove Image Preview
  removePreviewBtn.addEventListener('click', () => {
    clearPendingImage();
  });

  function clearPendingImage() {
    pendingFile = null;
    chatFileInput.value = '';
    imagePreviewBar.style.display = 'none';
    selectedImageTag.src = '';
    chatTextInput.placeholder = "Ask EcoSort AI: Where should I throw... ?";
  }

  // --- 4. Speech Recognition (Voice Input) ---
  let recognition = null;
  let isRecording = false;

  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-IN'; // Indian English accents helper

    recognition.onstart = () => {
      isRecording = true;
      btnChatMic.classList.add('recording-pulse');
      chatVoiceOverlay.classList.add('open');
      voiceOverlayStatus.innerText = "Listening... Speak clearly.";
      voiceOverlayTranscript.innerText = '"..."';
    };

    recognition.onresult = (event) => {
      const speechToTextResult = event.results[0][0].transcript;
      voiceOverlayTranscript.innerText = `"${speechToTextResult}"`;
      
      // Stop recording and send detected text
      setTimeout(() => {
        stopRecording();
        chatTextInput.value = speechToTextResult;
        handleUserSendMessage("Voice Ingestion");
      }, 1200);
    };

    recognition.onerror = (event) => {
      console.error("Speech Recognition Error:", event.error);
      voiceOverlayStatus.innerText = `Speech Error: ${event.error}`;
      setTimeout(() => {
        stopRecording();
        simulateSpeechTranscript();
      }, 1000);
    };

    recognition.onend = () => {
      stopRecording();
    };
  }

  btnChatMic.addEventListener('click', () => {
    if (isRecording) {
      stopRecording();
    } else {
      if (recognition) {
        recognition.start();
      } else {
        // Fallback for unsupported devices
        simulateSpeechTranscript();
      }
    }
  });

  voiceOverlayCloseBtn.addEventListener('click', () => {
    stopRecording();
  });

  function stopRecording() {
    isRecording = false;
    btnChatMic.classList.remove('recording-pulse');
    chatVoiceOverlay.classList.remove('open');
    if (recognition) {
      recognition.stop();
    }
  }

  // Simulate Speech recognition on browsers/devices without permission/APIs
  function simulateSpeechTranscript() {
    chatVoiceOverlay.classList.add('open');
    btnChatMic.classList.add('recording-pulse');
    voiceOverlayStatus.innerText = "Listening (Speech API Simulator)...";
    voiceOverlayTranscript.innerText = '"..."';

    const testSpeeches = [
      "where do i throw broken glass",
      "discarding expired medicine strips",
      "how to recycle vegetable peels",
      "disposing of spent lithium batteries"
    ];
    const speechSample = testSpeeches[Math.floor(Math.random() * testSpeeches.length)];

    let index = 0;
    const interval = setInterval(() => {
      voiceOverlayTranscript.innerText = `"${speechSample.slice(0, index + 1)}..."`;
      index++;
      if (index >= speechSample.length) {
        clearInterval(interval);
        setTimeout(() => {
          stopRecording();
          chatTextInput.value = speechSample;
          handleUserSendMessage("Voice Ingestion (Simulated)");
        }, 1000);
      }
    }, 70);
  }

  // --- 5. Message Processing Functions ---

  // Text Send Trigger
  function handleUserSendMessage(source = "Text Ingestion") {
    const rawText = chatTextInput.value.trim();
    
    // Check if there is an image uploaded or text typed
    if (!rawText && !pendingFile) {
      return;
    }

    // A. Display user message
    if (pendingFile) {
      // User sent image
      const imgReader = new FileReader();
      imgReader.onload = (e) => {
        appendImageMessage(e.target.result, "user");
        
        let label = rawText || pendingFile.name;
        if (rawText) {
          appendTextMessage(`"${rawText}"`, "user");
        } else {
          // Auto detect item name from filename
          let cleanFileName = pendingFile.name.toLowerCase().replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
          appendTextMessage(`[Photo Uploaded: ${cleanFileName}]`, "user");
        }
        
        // Clear inputs immediately
        clearPendingImage();
        chatTextInput.value = '';

        // Process image analysis simulation
        processAIResponse(label, "Image recognition sensor");
      };
      imgReader.readAsDataURL(pendingFile);
    } else {
      // Standard text message
      appendTextMessage(rawText, "user");
      chatTextInput.value = '';
      
      // Process text analysis
      processAIResponse(rawText, source);
    }
  }

  // Append a textual message bubble to the chat feed
  function appendTextMessage(text, sender) {
    const msgRow = document.createElement('div');
    msgRow.className = `chat-msg-row ${sender === 'user' ? 'user-msg' : 'bot-msg'}`;
    
    const svgIcon = sender === 'user' 
      ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`
      : `<svg class="bot-icon-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 15h.01M16 15h.01M12 19h.01"/></svg>`;

    msgRow.innerHTML = `
      <div class="msg-avatar">${svgIcon}</div>
      <div class="msg-bubble-wrap">
        <div class="msg-bubble text-bubble">
          <p>${escapeHtml(text)}</p>
        </div>
        <span class="msg-time">${getCurrentTimeString()}</span>
      </div>
    `;

    chatMessagesFeed.appendChild(msgRow);
    scrollFeedToBottom();
  }

  // Append an uploaded image bubble to the chat feed
  function appendImageMessage(imgDataUrl, sender) {
    const msgRow = document.createElement('div');
    msgRow.className = `chat-msg-row ${sender === 'user' ? 'user-msg' : 'bot-msg'}`;
    
    const svgIcon = sender === 'user' 
      ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`
      : `<svg class="bot-icon-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 15h.01M16 15h.01M12 19h.01"/></svg>`;

    msgRow.innerHTML = `
      <div class="msg-avatar">${svgIcon}</div>
      <div class="msg-bubble-wrap">
        <div class="chat-msg-image-bubble">
          <img src="${imgDataUrl}" alt="Trash upload">
        </div>
        <span class="msg-time">${getCurrentTimeString()}</span>
      </div>
    `;

    chatMessagesFeed.appendChild(msgRow);
    scrollFeedToBottom();
  }

  // Render a loading / typing indicator
  function appendTypingIndicator() {
    const typingRow = document.createElement('div');
    typingRow.className = 'chat-msg-row bot-msg typing-row-placeholder';
    
    typingRow.innerHTML = `
      <div class="msg-avatar">
        <svg class="bot-icon-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="11" width="18" height="10" rx="2"/>
          <circle cx="12" cy="5" r="2"/>
          <path d="M12 7v4M8 15h.01M16 15h.01M12 19h.01"/>
        </svg>
      </div>
      <div class="msg-bubble-wrap">
        <div class="typing-bubble">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      </div>
    `;
    chatMessagesFeed.appendChild(typingRow);
    scrollFeedToBottom();
  }

  function removeTypingIndicator() {
    const indicators = chatMessagesFeed.querySelectorAll('.typing-row-placeholder');
    indicators.forEach(ind => ind.remove());
  }

  // --- 6. Waste Processing Engine ---

  function processAIResponse(query, source) {
    // Show typing state
    appendTypingIndicator();

    setTimeout(() => {
      // Remove typing
      removeTypingIndicator();

      const normalizedQuery = query.toLowerCase().trim();
      let matchedData = null;

      // 1. Try DB substring / exact matches
      matchedData = findInKnowledgeBase(normalizedQuery);

      // 2. If no matches, fall back to keyword logic
      if (!matchedData) {
        matchedData = runHeuristicFallbackClassifier(normalizedQuery);
      }

      // 3. Render the output card as a bot bubble
      appendBotResponseCard(query, matchedData, source);

      // 4. Optionally read response aloud
      speakResponseText(matchedData.item, matchedData.category);

    }, 1500); // 1.5s typing delay to look realistic
  }

  function findInKnowledgeBase(query) {
    if (chatbotKnowledgeBase[query]) {
      return { item: query, ...chatbotKnowledgeBase[query] };
    }
    // Substring matching
    for (let key in chatbotKnowledgeBase) {
      if (query.includes(key) || key.includes(query)) {
        return { item: key, ...chatbotKnowledgeBase[key] };
      }
    }
    return null;
  }

  // Basic classification heuristics if item is not found in database
  function runHeuristicFallbackClassifier(query) {
    let category = "Dry/Recyclable";
    let instructions = "Dispose of this in the Blue dry recycling bin. Ensure it is empty and clean.";
    let why = "Cellulose, metal, clean glass, or hard plastics are recyclable and need to be segregated to avoid contamination.";

    function matchesList(words) {
      return words.some(w => query.includes(w));
    }

    if (matchesList(["banana", "apple", "peel", "scraps", "potato", "orange", "rice", "bone", "food", "egg", "tea", "coffee", "leaves", "grass", "flower", "fruit", "vegetable", "organic", "coconut"])) {
      category = "Wet/Organic";
      instructions = "Place directly in the Green organic composting bin.";
      why = "Composting organic materials returns rich minerals to soils and halts methane emissions in garbage dumps.";
    } 
    else if (matchesList(["battery", "phone", "charger", "cable", "headphones", "keyboard", "mouse", "laptop", "usb", "screen", "wire", "electronics", "plug", "mobile"])) {
      category = "E-waste";
      instructions = "Deliver directly to the Yellow E-waste collection bin or drop off at authorized electronic recyclers.";
      why = "Prevents toxic chemicals (mercury, flame retardants, cadmium) from seeping into water aquifers.";
    }
    else if (matchesList(["medicine", "pill", "tablet", "blister", "mask", "bandage", "needle", "syringe", "diaper", "napkin", "clinical", "cotton swab"])) {
      category = "Biomedical";
      instructions = "Securely wrap inside a clean newspaper, label it (or mark with red), and place in the Pink Sanitary waste bin.";
      why = "Prevents bacterial/pathogen transmission. Handled under bio-safety incinerator rules.";
    }
    else if (matchesList(["mercury", "paint", "pesticide", "aerosol", "spray", "motor oil", "chemical", "bleach", "poison", "toxin", "broken glass"])) {
      category = "Hazardous";
      instructions = "Put in the Red Hazardous bin. Keep closed and avoid touching hazardous contents.";
      why = "Laceration risks and high toxicology require separate municipal storage pools.";
    }
    else if (matchesList(["pizza", "styrofoam", "soiled", "greasy", "wax"])) {
      category = "Non-recyclable/Landfill";
      instructions = "Wrap in generic disposal bags and place in the landfill waste bin.";
      why = "Complex, oil-stained, or non-recyclable materials cannot be processed and must go to controlled landfills.";
    }

    let formattedName = query.charAt(0).toUpperCase() + query.slice(1);

    return {
      item: formattedName,
      category,
      instructions,
      why
    };
  }

  // Renders the customized cards in chat messages
  function appendBotResponseCard(itemName, data, source) {
    const msgRow = document.createElement('div');
    msgRow.className = 'chat-msg-row bot-msg';
    
    // Choose badge style based on waste category
    let badgeClass = "badge-dry";
    let accentBorderColor = "var(--cat-dry)";
    const cat = data.category.toLowerCase();
    
    if (cat.includes("wet") || cat.includes("organic")) {
      badgeClass = "badge-wet";
      accentBorderColor = "var(--cat-wet)";
    } else if (cat.includes("hazardous")) {
      badgeClass = "badge-hazardous";
      accentBorderColor = "var(--cat-hazardous)";
    } else if (cat.includes("e-waste")) {
      badgeClass = "badge-ewaste";
      accentBorderColor = "var(--cat-ewaste)";
    } else if (cat.includes("biomedical") || cat.includes("medical") || cat.includes("sanitary")) {
      badgeClass = "badge-medical";
      accentBorderColor = "var(--cat-medical)";
    } else if (cat.includes("landfill") || cat.includes("non-recyclable")) {
      badgeClass = "badge-nonrecyclable";
      accentBorderColor = "#64748b";
    }

    const titleDisplay = itemName.charAt(0).toUpperCase() + itemName.slice(1);

    msgRow.innerHTML = `
      <div class="msg-avatar">
        <svg class="bot-icon-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="11" width="18" height="10" rx="2"/>
          <circle cx="12" cy="5" r="2"/>
          <path d="M12 7v4M8 15h.01M16 15h.01M12 19h.01"/>
        </svg>
      </div>
      <div class="msg-bubble-wrap">
        
        <div class="card-bubble" style="border-left: 4px solid ${accentBorderColor};">
          
          <div class="card-header-block">
            <span class="card-title-name">${escapeHtml(titleDisplay)}</span>
            <span class="card-badge ${badgeClass}">${data.category}</span>
          </div>

          <div class="card-section">
            <div class="card-section-label">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              Disposal Instructions
            </div>
            <p class="card-section-content">${escapeHtml(data.instructions)}</p>
          </div>

          <div class="card-section">
            <div class="card-section-label">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              Why (Environmental Reason)
            </div>
            <p class="card-section-content">${escapeHtml(data.why)}</p>
          </div>
          
        </div>
        
        <span class="msg-time" style="font-size:0.7rem; color:#94a3b8; margin-top:2px;">
          Processed via ${source} at ${getCurrentTimeString()}
        </span>
      </div>
    `;

    chatMessagesFeed.appendChild(msgRow);
    scrollFeedToBottom();
  }

  // --- 7. Helper Utilities ---

  function scrollFeedToBottom() {
    chatMessagesFeed.scrollTop = chatMessagesFeed.scrollHeight;
  }

  function getCurrentTimeString() {
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    return `${hrs}:${mins}`;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Speech synthesis response reader
  function speakResponseText(itemName, category) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Terminate existing speakers
      
      const categorySpeech = category.replace("/", " or ");
      const textToSpeak = `${itemName} goes to ${categorySpeech} waste. Read disposal instructions in chat bubble.`;
      
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      
      const voices = window.speechSynthesis.getVoices();
      const engVoice = voices.find(v => v.lang.includes('en'));
      if (engVoice) {
        utterance.voice = engVoice;
      }
      
      window.speechSynthesis.speak(utterance);
    }
  }

  // Pre-fetch speech voices
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
  }
});
