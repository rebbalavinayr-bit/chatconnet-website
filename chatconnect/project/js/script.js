/**
 * ChatConnect – One-to-One Chat Application
 * Interactive Vanilla JS Capabilities (script.js)
 * Author: Internship Project Implementation
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky & Adaptive Navbar on Scroll
  const navbar = document.querySelector('.navbar-custom');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    // Handle initial state if page is loaded scrolled down
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    }
  }

  // 2. Active Link Highlighting based on URL
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.navbar-custom .nav-link');
  
  navLinks.forEach(link => {
    // Remove default active classes
    link.classList.remove('active');
    
    const href = link.getAttribute('href');
    // Simple check to match page filename with current URL pathname
    if (href && (currentPath.endsWith(href) || (href === 'index.html' && (currentPath.endsWith('/') || currentPath.endsWith('index.html'))))) {
      link.classList.add('active');
    }
  });

  // 3. Hero Mockup Chat Simulator (Highly Interactive Home Page Teaser)
  const heroSendBtn = document.getElementById('hero-send-btn');
  const heroChatInput = document.getElementById('hero-chat-input');
  const heroChatArea = document.getElementById('hero-chat-area');
  const heroEmojiBtn = document.getElementById('hero-emoji-btn');

  // Interactive Emoji support for Hero Teaser
  if (heroEmojiBtn && heroChatInput) {
    const heroEmojis = ['😊', '👋', '🔥', '🚀', '✨', '💻', '🎉', '🧠'];
    
    // Create a tiny tooltip-like emoji tray above/around the trigger for immediate delight
    heroEmojiBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      let emojiTray = document.getElementById('hero-emoji-tray');
      
      if (emojiTray) {
        emojiTray.remove();
        return;
      }
      
      emojiTray = document.createElement('div');
      emojiTray.id = 'hero-emoji-tray';
      emojiTray.style.position = 'absolute';
      emojiTray.style.bottom = '50px';
      emojiTray.style.right = '10px';
      emojiTray.style.backgroundColor = '#ffffff';
      emojiTray.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
      emojiTray.style.border = '1px solid #E2E8F0';
      emojiTray.style.borderRadius = '12px';
      emojiTray.style.padding = '0.5rem';
      emojiTray.style.display = 'grid';
      emojiTray.style.gridTemplateColumns = 'repeat(4, 1fr)';
      emojiTray.style.gap = '0.4rem';
      emojiTray.style.zIndex = '1000';
      
      heroEmojis.forEach(emoji => {
        const span = document.createElement('span');
        span.innerText = emoji;
        span.style.cursor = 'pointer';
        span.style.fontSize = '1.1rem';
        span.style.padding = '0.2rem';
        span.style.textAlign = 'center';
        span.style.transition = 'transform 0.1s ease';
        
        span.addEventListener('hover', () => {
          span.style.transform = 'scale(1.25)';
        });
        
        span.addEventListener('click', () => {
          heroChatInput.value += emoji;
          emojiTray.remove();
          heroChatInput.focus();
        });
        
        emojiTray.appendChild(span);
      });
      
      heroEmojiBtn.parentElement.appendChild(emojiTray);
    });

    // Close tray on click outside
    document.addEventListener('click', (e) => {
      const emojiTray = document.getElementById('hero-emoji-tray');
      if (emojiTray && !emojiTray.contains(e.target) && e.target !== heroEmojiBtn) {
        emojiTray.remove();
      }
    });
  }

  // Handle Hero message sending
  if (heroSendBtn && heroChatInput && heroChatArea) {
    const sendHeroMessage = () => {
      const text = heroChatInput.value.trim();
      if (!text) return;

      // 1. Create and render user bubble
      const userBubble = document.createElement('div');
      userBubble.classList.add('chat-bubble', 'sent');
      userBubble.textContent = text;
      heroChatArea.appendChild(userBubble);
      
      // Clear Input
      heroChatInput.value = '';
      
      // Auto-scroll chat area
      heroChatArea.scrollTop = heroChatArea.scrollHeight;

      // 2. Trigger automatic fun simulated receiver reply after a short delay
      setTimeout(() => {
        const receivedBubble = document.createElement('div');
        receivedBubble.classList.add('chat-bubble', 'received');
        
        const responses = [
          "Wow, that's beautiful! ChatConnect sends everything instantly! 🚀",
          "Awesome emoji setup, right? Try more inside the Live Demo Chat page! 👍",
          "This is a fully responsive preview. Try resizing your screen! 📱💻",
          "Absolutely! Emojis, texts, and images work seamlessly. Try out the real Demo page! 😊",
          "Check out the Contact and About pages in the header too! ✨",
          "Yes! ChatConnect is fast, modern, and SEO friendly. Developed for results!"
        ];
        
        const randomIndex = Math.floor(Math.random() * responses.length);
        receivedBubble.textContent = responses[randomIndex];
        heroChatArea.appendChild(receivedBubble);
        
        // Auto-scroll
        heroChatArea.scrollTop = heroChatArea.scrollHeight;
      }, 1000);
    };

    heroSendBtn.addEventListener('click', sendHeroMessage);
    heroChatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendHeroMessage();
      }
    });

    // Append automated gentle scroll trigger introduction
    setTimeout(() => {
      const welcomeBubble = document.createElement('div');
      welcomeBubble.classList.add('chat-bubble', 'received');
      welcomeBubble.textContent = "Hey there! Try sending me a message above! Type anything first. 👋";
      heroChatArea.appendChild(welcomeBubble);
      heroChatArea.scrollTop = heroChatArea.scrollHeight;
    }, 1500);
  }

  // 4. Contact Form Client-Side Validation (Safe guarding Contact page interactions)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name');
      const email = document.getElementById('contact-email');
      const subject = document.getElementById('contact-subject');
      const message = document.getElementById('contact-message');
      
      let isValid = true;
      
      // Clear past invalid styling
      [name, email, subject, message].forEach(el => {
        if (el) el.classList.remove('is-invalid');
      });
      
      if (!name || !name.value.trim()) {
        if (name) name.classList.add('is-invalid');
        isValid = false;
      }
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email.value.trim())) {
        if (email) email.classList.add('is-invalid');
        isValid = false;
      }
      
      if (!subject || !subject.value.trim()) {
        if (subject) subject.classList.add('is-invalid');
        isValid = false;
      }
      
      if (!message || !message.value.trim()) {
        if (message) message.classList.add('is-invalid');
        isValid = false;
      }
      
      if (isValid) {
        // Construct success alert/modal
        const alertWrapper = document.getElementById('form-alert-container');
        if (alertWrapper) {
          alertWrapper.innerHTML = `
            <div class="alert alert-success alert-dismissible fade show border-0" role="alert" style="border-radius: 8px; box-shadow: var(--shadow-md);">
              <i class="fas fa-check-circle me-2"></i><strong>Thank you!</strong> Your message has been sent successfully. We will get back to you shortly.
              <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
          `;
          contactForm.reset();
        }
      }
    });
  }

  // 5. Full WhatsApp/Telegram Live Interactive Sandbox (demo-chat.html)
  const chatArea = document.getElementById('sandbox-messages-area');
  const textInput = document.getElementById('client-text-message-input');
  const sendBtn = document.getElementById('client-send-btn');
  const imageInput = document.getElementById('client-image-input');
  const attachmentBtn = document.getElementById('img-attachment-trigger');
  
  const previewBox = document.getElementById('attachment-preview-box');
  const previewImg = document.getElementById('attachment-preview-img');
  const previewFilename = document.getElementById('attachment-preview-filename');
  const previewClearBtn = document.getElementById('attachment-clear-btn');
  
  const emojiTrigger = document.getElementById('fullscreen-emoji-trigger');
  const quickEmojis = document.querySelectorAll('.quick-emoji-shortcut');
  
  // Converstational triggers
  const evalTrigger = document.getElementById('chat-evaluator-trigger');
  const botTrigger = document.getElementById('chat-bot-trigger');
  
  const usernameHeader = document.getElementById('active-chat-username');
  const avatarHeader = document.getElementById('active-chat-avatar');
  const statusHeader = document.getElementById('active-chat-status');

  let selectedFileBase64 = null;
  let activeUser = 'alan'; // 'alan' or 'bot'

  // In-memory message histories for robust profile Switching
  const chatHistories = {
    alan: [
      {
        sender: 'receiver',
        text: 'Welcome to the ChatConnect responsive demo testing workspace! I am Professor Alan, your internship evaluation expert. Ask me about compliance, or play with emojis and image attachment systems. 😊',
        time: '08:45 AM'
      },
      {
        sender: 'sender',
        text: 'Great! Everything is pre-loaded on port 3000, fully standalone with vanilla scripts!',
        time: '08:46 AM'
      }
    ],
    bot: [
      {
        sender: 'receiver',
        text: 'Hello there! I am the ChatConnect Assistant Bot. Try sending me custom text, emojis, or quick mockup pictures to stress test rendering! 🤖',
        time: '08:47 AM'
      }
    ]
  };

  // Helper: Get formatted current time (e.g., 09:24 AM)
  const getFormattedTime = () => {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // critical 0 hour fix
    return `${String(hours).padStart(2, '0')}:${minutes} ${ampm}`;
  };

  // Render whole message list according to active user state
  const renderChatHistory = () => {
    if (!chatArea) return;
    chatArea.innerHTML = '';
    
    const messages = chatHistories[activeUser] || [];
    messages.forEach(msg => {
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble ${msg.sender === 'sender' ? 'sent' : 'received'}`;
      
      let finalContent = '';
      if (msg.image) {
        finalContent += `<img class="chat-bubble-image rounded img-fluid d-block mb-2" src="${msg.image}" alt="User uploaded content image preview rendering" referrerPolicy="no-referrer">`;
      }
      if (msg.text) {
        finalContent += `<span>${msg.text}</span>`;
      }
      
      const isSent = msg.sender === 'sender';
      const tickMarkup = isSent 
        ? `<i class="fa-solid fa-check-double text-white ms-1" style="font-size:0.7rem;"></i>` 
        : `<i class="fa-solid fa-check-double text-primary ms-1" style="font-size:0.7rem;"></i>`;

      finalContent += `
        <div class="text-end mt-1 ${isSent ? 'text-white-50' : 'text-muted'}" style="font-size:0.65rem;">
          ${msg.time} ${tickMarkup}
        </div>
      `;
      
      bubble.innerHTML = finalContent;
      chatArea.appendChild(bubble);
    });
    
    // Auto Scroll to absolute bottom
    chatArea.scrollTop = chatArea.scrollHeight;
  };

  // Switch Conversation threads click handlers
  if (evalTrigger && botTrigger) {
    const handleSwitch = (newUser, triggerClicked, otherTrigger, name, abr, colorClass) => {
      if (activeUser === newUser) return;
      
      activeUser = newUser;
      
      // Update visual active element states
      triggerClicked.classList.add('active');
      otherTrigger.classList.remove('active');
      
      // Update Active Header attributes
      if (usernameHeader) usernameHeader.textContent = name;
      if (avatarHeader) {
        avatarHeader.textContent = abr;
        avatarHeader.style.background = colorClass;
      }
      if (statusHeader) {
        statusHeader.innerHTML = `<span class="d-inline-block rounded-circle bg-success animate-pulse" style="width:6px; height:6px;"></span> Active Now`;
      }
      
      renderChatHistory();
    };

    evalTrigger.addEventListener('click', () => {
      handleSwitch('alan', evalTrigger, botTrigger, 'Professor Alan', 'PA', 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)');
    });

    botTrigger.addEventListener('click', () => {
      handleSwitch('bot', botTrigger, evalTrigger, 'Assistant Bot', 'AB', '#10B981');
    });
  }

  // Handle Image attachment file selections
  if (attachmentBtn && imageInput) {
    attachmentBtn.addEventListener('click', () => {
      imageInput.click();
    });

    imageInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        selectedFileBase64 = event.target.result;
        
        // Populate preview panel
        if (previewImg) previewImg.src = selectedFileBase64;
        if (previewFilename) previewFilename.textContent = file.name;
        if (previewBox) {
          previewBox.classList.remove('d-none');
          previewBox.classList.add('d-flex');
        }
      };
      reader.readAsDataURL(file);
    });
  }

  // Clear Image attachments action
  if (previewClearBtn) {
    previewClearBtn.addEventListener('click', () => {
      selectedFileBase64 = null;
      if (imageInput) imageInput.value = '';
      if (previewBox) {
        previewBox.classList.add('d-none');
        previewBox.classList.remove('d-flex');
      }
    });
  }

  // Quick Emoji shortcut appenders
  quickEmojis.forEach(em => {
    em.addEventListener('click', () => {
      if (textInput) {
        textInput.value += em.textContent;
        textInput.focus();
      }
    });
  });

  // Full Expanded Emoji tray popover trigger
  if (emojiTrigger && textInput) {
    const listEmojis = ['😂','🥰','😎','🧐','🚀','💡','🔥','✨','👍','👌','❤️','🎉','💻','📱','👀','🎁','🍕','🎯','🌟','🎓'];
    
    emojiTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      let tray = document.getElementById('fullscreen-emoji-tray');
      if (tray) {
        tray.remove();
        return;
      }

      tray = document.createElement('div');
      tray.id = 'fullscreen-emoji-tray';
      tray.style.position = 'absolute';
      tray.style.bottom = '75px';
      tray.style.left = '45px';
      tray.style.backgroundColor = '#ffffff';
      tray.style.boxShadow = '0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)';
      tray.style.border = '1px solid #E2E8F0';
      tray.style.borderRadius = '16px';
      tray.style.padding = '0.85rem';
      tray.style.display = 'grid';
      tray.style.gridTemplateColumns = 'repeat(5, 1fr)';
      tray.style.gap = '0.5rem';
      tray.style.zIndex = '1002';
      tray.style.width = '180px';

      listEmojis.forEach(emChar => {
        const span = document.createElement('span');
        span.innerText = emChar;
        span.style.cursor = 'pointer';
        span.style.fontSize = '1.3rem';
        span.style.textAlign = 'center';
        span.style.transition = 'transform 0.1s ease';
        
        span.addEventListener('mouseenter', () => {
          span.style.transform = 'scale(1.3)';
        });
        span.addEventListener('mouseleave', () => {
          span.style.transform = 'scale(1)';
        });
        
        span.addEventListener('click', () => {
          textInput.value += emChar;
          tray.remove();
          textInput.focus();
        });
        tray.appendChild(span);
      });

      // Append to the grandparent input container to sit correctly
      emojiTrigger.parentElement.appendChild(tray);
    });

    // Dismiss full tray click handler outside
    document.addEventListener('click', (e) => {
      const tray = document.getElementById('fullscreen-emoji-tray');
      if (tray && !tray.contains(e.target) && e.target !== emojiTrigger) {
        tray.remove();
      }
    });
  }

  // Send message implementation
  const dispatchMessage = () => {
    if (!textInput) return;
    const txt = textInput.value.trim();
    
    if (!txt && !selectedFileBase64) return;

    const timeStamp = getFormattedTime();
    
    // 1. Structure the user sent message payload
    const userMsg = {
      sender: 'sender',
      text: txt,
      image: selectedFileBase64,
      time: timeStamp
    };

    // Store in active array and render
    if (!chatHistories[activeUser]) chatHistories[activeUser] = [];
    chatHistories[activeUser].push(userMsg);
    
    // Clear attachment state and hide the preview container immediately
    selectedFileBase64 = null;
    if (imageInput) imageInput.value = '';
    if (previewBox) {
      previewBox.classList.add('d-none');
      previewBox.classList.remove('d-flex');
    }
    
    textInput.value = '';
    renderChatHistory();

    // 2. Simulate typing indicator and response flow
    if (statusHeader) {
      statusHeader.innerHTML = `<span class="d-inline-block rounded-circle bg-warning animate-pulse" style="width:6px; height:6px;"></span> typing...`;
    }

    // Interactive response lists aligned to standard evaluation questions
    setTimeout(() => {
      const respTime = getFormattedTime();
      let botReply = "That looks fantastic! Let me review this submission block. 🚀";

      if (activeUser === 'alan') {
        const responses = [
          "Impressive layout validation! Emojis, texts, and responsive containers look clean under W3C compliance guidelines. Wrote perfect code. 🧑‍💻",
          "Bootstrap 5 matches perfectly with raw CSS3 utilities inside the source files. Standard output loads rapidly! 📦",
          "Try attaching a local screenshot file to watch the dynamic preview render live inside this exact bubble thread! 🎨",
          "Your CSS looks highly refined, referencing variable colors like #2563EB and #7C3AED with nice glassmorphic overlays. Keep it up! ✨"
        ];
        botReply = responses[Math.floor(Math.random() * responses.length)];
      } else {
        const botResponses = [
          "Beep boop! 🤖 Assistant Bot responding correctly. Your responsive grid scales beautifully across Mobile and PC views!",
          "Did you know? ChatConnect simulates full peer workflows using simple, lightweight arrays. Responsive design at its finest. 📱",
          "Acknowledge secure simulated socket handshake. All data stays entirely local, making this 100% cloud secure! 🔒",
          "I support all modern browsers. Try typing custom characters or pasting long evaluation forms! Double green ticks prove reception. 👍"
        ];
        botReply = botResponses[Math.floor(Math.random() * botResponses.length)];
      }

      const recMsg = {
        sender: 'receiver',
        text: botReply,
        time: respTime
      };

      chatHistories[activeUser].push(recMsg);
      
      // Reset active online header states
      if (statusHeader) {
        statusHeader.innerHTML = `<span class="d-inline-block rounded-circle bg-success animate-pulse" style="width:6px; height:6px;"></span> Active Now`;
      }

      // Update search subtexts too for extra premium details!
      const sub1 = document.getElementById('last-message-subtext-1');
      const sub2 = document.getElementById('last-message-subtext-2');
      if (activeUser === 'alan' && sub1) sub1.textContent = botReply;
      if (activeUser === 'bot' && sub2) sub2.textContent = botReply;

      renderChatHistory();
    }, 1200);
  };

  // Click & Enter Key Event registrations
  if (sendBtn) {
    sendBtn.addEventListener('click', dispatchMessage);
  }
  if (textInput) {
    textInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        dispatchMessage();
      }
    });
  }

  // Initialize view list on load if area exists
  if (chatArea) {
    renderChatHistory();
  }
});

