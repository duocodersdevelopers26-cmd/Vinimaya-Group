// AI Chat Bot
const aiChatToggle = document.getElementById('aiChatToggle');
const aiChatWidget = document.getElementById('aiChatWidget');
const chatClose = document.getElementById('chatClose');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatMessages = document.getElementById('chatMessages');

let chatHistory = [];

// Toggle chat widget
aiChatToggle.addEventListener('click', () => {
  aiChatWidget.classList.toggle('active');
  if (aiChatWidget.classList.contains('active')) {
    chatInput.focus();
  }
});

// Close chat widget
chatClose.addEventListener('click', () => {
  aiChatWidget.classList.remove('active');
});

// Send message
chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

function sendMessage() {
  const message = chatInput.value.trim();
  if (!message) return;

  // Add user message
  addMessage(message, 'user');
  chatInput.value = '';
  chatSend.disabled = true;

  // Show typing indicator
  showTypingIndicator();

  // Call AI API
  callAiApi(message);
}

function addMessage(text, sender) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `chat-message ${sender}-message`;
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.textContent = text;
  
  messageDiv.appendChild(contentDiv);
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
  const messageDiv = document.createElement('div');
  messageDiv.className = 'chat-message bot-message';
  messageDiv.id = 'typingIndicator';
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content typing-indicator';
  contentDiv.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
  
  messageDiv.appendChild(contentDiv);
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
  const typingIndicator = document.getElementById('typingIndicator');
  if (typingIndicator) typingIndicator.remove();
}

async function callAiApi(userMessage) {
  try {
    // ADD YOUR API ENDPOINT HERE
    // This is a sample - you'll need to create a backend endpoint
    const apiKey = 'YOUR_OPENAI_API_KEY'; // Replace with your API key
    
    if (apiKey === 'YOUR_OPENAI_API_KEY') {
      removeTypingIndicator();
      addMessage(
        'AI Assistant not configured. Please add your OpenAI API key in the code to enable this feature.',
        'bot'
      );
      chatSend.disabled = false;
      return;
    }

    // Store conversation history
    chatHistory.push({ role: 'user', content: userMessage });

    // Call OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are Vinimaya Group's AI Assistant. You help answer questions about 3D visualization, animation, video editing, and our services. 
            
Vinimaya Group Info:
- Based in Surat, Gujarat, India
- Services: 3D Product Visualization, 3D Animation, Video Editing, Architectural Walkthroughs, Brand Films, CGI & VFX
- Email: vinimayagroup26@gmail.com
- Phone/WhatsApp: +91 96879 91925
- Website: vinimayagroup.com

Be helpful, professional, and concise. If asked about pricing or detailed project requirements, encourage them to contact via email or phone.`
          },
          ...chatHistory
        ],
        temperature: 0.7,
        max_tokens: 300
      })
    });

    if (!response.ok) throw new Error('API Error');
    
    const data = await response.json();
    const botMessage = data.choices[0].message.content;
    
    chatHistory.push({ role: 'assistant', content: botMessage });
    
    removeTypingIndicator();
    addMessage(botMessage, 'bot');
  } catch (error) {
    removeTypingIndicator();
    addMessage(
      'Sorry, I encountered an error. Please try again or contact us directly at vinimayagroup26@gmail.com',
      'bot'
    );
  }
  
  chatSend.disabled = false;
}

// Custom cursor
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX; my=e.clientY;
  cursor.style.left=mx+'px'; cursor.style.top=my+'px';
});
(function anim(){
  rx+=(mx-rx)*0.1; ry+=(my-ry)*0.1;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  requestAnimationFrame(anim);
})();
document.querySelectorAll('a,button,.service-card,.work-card,.hl-row,.faq-q').forEach(el=>{
  el.addEventListener('mouseenter',()=>{ cursor.style.width='16px'; cursor.style.height='16px'; ring.style.width='50px'; ring.style.height='50px'; });
  el.addEventListener('mouseleave',()=>{ cursor.style.width='8px'; cursor.style.height='8px'; ring.style.width='34px'; ring.style.height='34px'; });
});

// Scroll reveal
const obs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); } });
},{threshold:0.08});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// Stagger grid children
document.querySelectorAll('.work-grid,.stats-bar,.process-grid,.testi-grid,.industries-grid').forEach(g=>{
  [...g.children].forEach((c,i)=>{ c.style.transitionDelay=i*0.08+'s'; c.classList.add('reveal'); obs.observe(c); });
});

// FAQ accordion
document.querySelectorAll('.faq-q').forEach(q=>{
  q.addEventListener('click',()=>{
    const item = q.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
    if(!isOpen) item.classList.add('open');
  });
});

// Form submit
document.getElementById('sendBtn').addEventListener('click',function(){
  const inputs = document.querySelectorAll('.form-control');
  let valid = true;
  inputs.forEach(i=>{ if(i.hasAttribute('required') && !i.value){ i.style.borderColor='rgba(255,100,100,0.5)'; valid=false; } else { i.style.borderColor=''; } });
  if(!valid) return;
  this.textContent = '✓ Brief Sent — We\'ll respond within 24hrs';
  this.style.background = 'transparent';
  this.style.color = 'var(--white)';
  setTimeout(()=>{ this.textContent='Send Project Brief →'; this.style.background=''; this.style.color=''; }, 5000);
});

