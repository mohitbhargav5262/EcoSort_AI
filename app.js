// EcoSort AI General Application Script
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHomeTerminal();
  initHowItWorksInteractions();
});

// Mobile Navigation Toggle
function initNavbar() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
      // Toggle menu icon animation
      const spans = menuBtn.querySelectorAll('span');
      if (navLinks.classList.contains('mobile-open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });
  }
}

// Home Page Terminal Log Simulator
function initHomeTerminal() {
  const terminalBody = document.getElementById('terminal-body');
  if (!terminalBody) return;

  const mockLogs = [
    { type: 'info', prefix: 'OCR_PIPELINE', msg: 'Scanning video buffer stream for contours...' },
    { type: 'success', prefix: 'CLASSIFIER', msg: 'Segregating: "aluminum soda can" -> Metal -> Dry Waste (Recyclable). Target: Blue Bin.' },
    { type: 'info', prefix: 'RAG_STORE', msg: 'Fetching localized Municipal Solid Waste Rules 2016 for Jaipur district...' },
    { type: 'success', prefix: 'CLASSIFIER', msg: 'Segregating: "spent lemon wedges" -> Cellulose -> Wet Waste (Organic). Target: Green Bin.' },
    { type: 'warn', prefix: 'API_CONNECTOR', msg: 'Slight delay detected in Claude Sonnet API endpoint. Retrying RAG fallback.' },
    { type: 'success', prefix: 'CLASSIFIER', msg: 'Segregating: "expired cough syrup bottle" -> Mixed Chemical -> Hazardous Waste. Target: Red Bin.' },
    { type: 'info', prefix: 'SPEECH_NLP', msg: 'Speech recognition audio packet captured: "where does cardboard go?"' },
    { type: 'success', prefix: 'CLASSIFIER', msg: 'Segregating: "flat cardboard box" -> Cellulose fibers -> Dry Waste (Recyclable). Target: Blue Bin.' },
    { type: 'error', prefix: 'CAMERA_NODE', msg: 'Camera exposure anomaly resolved. Automatic white balance adjusted.' },
    { type: 'success', prefix: 'CLASSIFIER', msg: 'Segregating: "broken computer mouse" -> Polycarbonate/PCB -> E-Waste. Target: Yellow Bin.' },
    { type: 'info', prefix: 'RAG_STORE', msg: 'Indexing nearest e-waste collection center near Mansarovar...' },
    { type: 'success', prefix: 'CLASSIFIER', msg: 'Segregating: "used diaper pack" -> Super-absorbent polymer -> Sanitary/Medical Waste. Target: Pink/Red Bin.' },
    { type: 'success', prefix: 'CLASSIFIER', msg: 'Segregating: "coffee grounds" -> Organic compostable -> Wet Waste. Target: Green Bin.' }
  ];

  let logIndex = 0;

  function appendLog() {
    const now = new Date();
    const pad = (num) => String(num).padStart(2, '0');
    const timeString = `[${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}]`;
    const log = mockLogs[logIndex];

    const logLine = document.createElement('div');
    logLine.className = 'log-line';
    logLine.style.animation = 'fadeIn 0.3s ease-out forwards';
    
    logLine.innerHTML = `
      <span class="log-time">${timeString}</span>
      <span class="log-prefix">${log.prefix}:</span>
      <span class="log-message ${log.type}">${log.msg}</span>
    `;

    terminalBody.appendChild(logLine);
    terminalBody.scrollTop = terminalBody.scrollHeight;

    // Limit visible lines to 20 to avoid DOM bloat
    if (terminalBody.childElementCount > 20) {
      terminalBody.removeChild(terminalBody.firstChild);
    }

    logIndex = (logIndex + 1) % mockLogs.length;

    // Schedule next log
    const nextDelay = Math.random() * 2000 + 3000; // 3 to 5 seconds
    setTimeout(appendLog, nextDelay);
  }

  // Start logs
  setTimeout(appendLog, 4000);
}

// How It Works interactive test cards
function initHowItWorksInteractions() {
  const cardText = document.getElementById('demo-card-text');
  const cardImage = document.getElementById('demo-card-image');
  const cardVoice = document.getElementById('demo-card-voice');

  if (!cardText || !cardImage || !cardVoice) return;

  const textExamples = [
    { user: "pizza box with cheese residue", ai: "Biodegradable. Greasy paper cannot be recycled. Compost it!" },
    { user: "egg shells & tea bags", ai: "Organic (Wet). Eggshells add calcium to soil. Put in Green Bin." },
    { user: "clean glass juice bottle", ai: "Dry Waste (Recyclable). Rinse first. Recycle in Blue Bin." }
  ];

  const imageExamples = [
    { user: "[Photo of plastic bottle]", ai: "Recyclable (Dry). Empty contents. Recycle in Blue Bin." },
    { user: "[Photo of rotting apple core]", ai: "Organic (Wet). Biodegradable. Place in Green Bin." },
    { user: "[Photo of broken mechanical keyboard]", ai: "E-Waste. Heavy metals. Drop at local e-waste collection point." }
  ];

  const voiceExamples = [
    { user: "Where do I throw old mercury thermometer?", ai: "Hazardous waste. Toxic mercury. Deliver to hazard centers." },
    { user: "Can I recycle aluminum soda cans?", ai: "Yes, Dry Waste. 100% recyclable. Put in Blue Bin." },
    { user: "Disposing of expired tablets/medicines", ai: "Medical Waste. Return to pharmacies or toxic collection bins." }
  ];

  let textIdx = 0;
  let imageIdx = 0;
  let voiceIdx = 0;

  cardText.addEventListener('click', () => {
    textIdx = (textIdx + 1) % textExamples.length;
    const box = document.getElementById('demo-box-text');
    box.style.opacity = '0.3';
    setTimeout(() => {
      box.innerHTML = `
        <div class="demo-user-msg"><strong>User:</strong> "${textExamples[textIdx].user}"</div>
        <div class="demo-ai-msg"><strong>AI:</strong> "${textExamples[textIdx].ai}"</div>
      `;
      box.style.opacity = '1';
    }, 150);
  });

  cardImage.addEventListener('click', () => {
    imageIdx = (imageIdx + 1) % imageExamples.length;
    const box = document.getElementById('demo-box-image');
    box.style.opacity = '0.3';
    setTimeout(() => {
      box.innerHTML = `
        <div class="demo-user-msg"><strong>User:</strong> ${imageExamples[imageIdx].user}</div>
        <div class="demo-ai-msg"><strong>AI:</strong> "${imageExamples[imageIdx].ai}"</div>
      `;
      box.style.opacity = '1';
    }, 150);
  });

  cardVoice.addEventListener('click', () => {
    voiceIdx = (voiceIdx + 1) % voiceExamples.length;
    const box = document.getElementById('demo-box-voice');
    box.style.opacity = '0.3';
    setTimeout(() => {
      box.innerHTML = `
        <div class="demo-user-msg"><strong>User:</strong> "${voiceExamples[voiceIdx].user}"</div>
        <div class="demo-ai-msg"><strong>AI:</strong> "${voiceExamples[voiceIdx].ai}"</div>
      `;
      box.style.opacity = '1';
    }, 150);
  });
}
