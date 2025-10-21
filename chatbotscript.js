// === Chatbot Toggle ===
function toggleChat() {
  const chatBody = document.getElementById("chatbot-body");
  chatBody.style.display =
    chatBody.style.display === "block" ? "none" : "block";
}

// === Chatbot Logic ===
function handleKeyPress(event) {
  if (event.key === "Enter") sendMessage();
}

function sendMessage() {
  const input = document.getElementById("user-input");
  const messages = document.getElementById("chatbot-messages");
  const userText = input.value.trim();
  if (!userText) return;

  // Display user message
  messages.innerHTML += `<div class="user">${userText}</div>`;
  input.value = "";
  messages.scrollTop = messages.scrollHeight;

  // Simple responses
  const botResponse = getBotResponse(userText.toLowerCase());
  setTimeout(() => {
    messages.innerHTML += `<div class="bot">${botResponse}</div>`;
    messages.scrollTop = messages.scrollHeight;
  }, 500);
}

// === Predefined Responses ===
function getBotResponse(input) {
  if (input.includes("hello") || input.includes("hi"))
    return "Hello! 👋 How can I help you today?";
  if (input.includes("name")) return "I'm your friendly portfolio bot 🤖";
  if (input.includes("who are you")) return "I'm Daryll's assistant chatbot!";
  if (input.includes("what do you do"))
    return "I can answer basic questions about Daryll's portfolio.";
  if (input.includes("skills"))
    return "Daryll is skilled in HTML, CSS, Figma, and Game Development 🎮";
  if (input.includes("contact"))
    return "You can contact Daryll through the contact form or on GitHub!";
  if (input.includes("github"))
    return '<a href="https://github.com/mahiruushiinaaaaa-netizen" target="_blank">Visit Daryll\'s GitHub</a>';
  if (input.includes("bye")) return "Goodbye! 👋 Have a great day!";
  return "I'm not sure how to answer that yet 😅";
  if (input.includes("fb")) return "Goodbye! 👋 Have a great day!";
  return "I'm not sure how to answer that yet 😅";
}

