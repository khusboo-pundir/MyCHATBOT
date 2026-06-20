function reply(text) {
    const chatBody = document.getElementById("chatBody");
    const botMsg = document.createElement("div");
    botMsg.className = "msg bot";
  
    const lower = text.toLowerCase();
  
    if (lower.includes("hi") || lower.includes("hello")) {
      botMsg.textContent = "Hey there!";
    } else if (lower.includes("how are you")) {
      botMsg.textContent = "I'm good! How about you?";
    } else if (lower.includes("your channel")) {
      botMsg.textContent = "Check out Keysoft Channel!";
    } else if (lower.includes("bye")) {
      botMsg.textContent = "Goodbye! See you again!";
    } else {
      botMsg.textContent = "Not sure I got that.";
    }
  
    chatBody.appendChild(botMsg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }
  
  function sendMessage() {
    const input = document.getElementById("userInput");
    const msg = input.value.trim();
    if (!msg) return;
  
    const userMsg = document.createElement("div");
    userMsg.className = "msg user";
    userMsg.textContent = msg;
  
    const chatBody = document.getElementById("chatBody");
    chatBody.appendChild(userMsg);
  
    input.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;
  
    setTimeout(() => reply(msg), 500);
  }
  