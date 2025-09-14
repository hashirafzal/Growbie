document.addEventListener("DOMContentLoaded", () => {
  const chatContainer = document.getElementById("chat");
  const userInput = document.getElementById("user-input");
  const sendBtn = document.getElementById("send-btn");
  const modeToggle = document.getElementById("mode-toggle");

  // Night mode toggle
  modeToggle.addEventListener("change", () => {
    document.body.classList.toggle("dark", modeToggle.checked);
  });

  // --- Utility: Create chat message ---
  function createMessage(content, sender) {
    const msg = document.createElement("div");
    msg.classList.add("message", sender);
    msg.innerHTML = content;
    chatContainer.appendChild(msg);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    return msg;
  }

  // --- Typing bubble ---
  function showTyping() {
    const typing = document.createElement("div");
    typing.classList.add("typing");
    typing.innerHTML = `
      <span class="dot"></span>
      <span class="dot"></span>
      <span class="dot"></span>
      <span class="dot"></span>
    `;
    chatContainer.appendChild(typing);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    return typing;
  }

  // --- Typing effect with Markdown support ---
  function typeText(element, text, speed = 0) {
    // Clean text: remove trailing spaces
    text = text.trimEnd();

    // Pre-render Markdown safely
    const html = marked.parse(text, { breaks: true });

    // Split into characters of HTML string
    let i = 0;
    function typing() {
      if (i < html.length) {
        element.innerHTML = html.substring(0, i + 1);
        i++;
        chatContainer.scrollTop = chatContainer.scrollHeight;
        setTimeout(typing, speed);
      }
    }
    typing();
  }

  // --- Initial greeting ---
  createMessage(
    "👋 Hello, I am <strong>Growbie🌱</strong>, your learning companion!<br>How can I help you today?",
    "bot"
  );

  // --- Send message ---
  async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    createMessage(text, "user");
    userInput.value = "";

    const typingBubble = showTyping();

    try {
      // In production, this would be configured through build tools
      const BACKEND_URL = 'http://localhost:5000';
      
      const response = await fetch(`${BACKEND_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          provider: document.getElementById("provider").value
        }),
      });

      const data = await response.json();

      typingBubble.remove();

      const botMsg = createMessage("", "bot");
      typeText(botMsg, data.reply, 10);

    } catch (error) {
      typingBubble.remove();
      createMessage("⚠️ Error: Could not connect to server.", "bot");
      console.error(error);
    }
  }

  sendBtn.addEventListener("click", sendMessage);
  userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });
});
