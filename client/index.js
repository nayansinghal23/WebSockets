const loader = document.querySelector("#loader");
const messages = document.querySelector(".messages");

let socket = null;

const init = () => {
  const ws = new WebSocket("ws://localhost:8080");

  ws.onopen = () => {
    socket = ws;
    loader.classList.add("hide");
    messages.classList.remove("hide");
  };

  ws.onmessage = (message) => emitMessges(message.data);

  ws.onerror = (error) => {
    console.error("❌ WebSocket error: ", error);
  };

  ws.onclose = () => {
    socket = null;
    ws.log("🔌 Disconnected");
  };
};

const emitMessges = (message) => {
  const p = document.createElement("p");
  p.textContent = message;
  messages.appendChild(p);
};

window.addEventListener("load", init);
window.addEventListener("beforeunload", () => {
  if (socket && socket.readyState === WebSocket.OPEN) socket.close();
});
