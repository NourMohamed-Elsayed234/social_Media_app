// const socket = io("http://localhost:3000")
// socket.on("connect", (socket)=>{
//     console.log("socket connected")
// })
// socket.emit("product",{message:"this is a new poroduct"})

// socket.on("productAdded",(data)=>{
//     console.log(data)
// })


const socket = io("http://localhost:3000");

const $ = (s) => document.querySelector(s);
const messagesEl = $("#messages");
const form = $("#form");
const input = $("#input");
const typingEl = $("#typing");
const typingText = $("#typingText");
const contactsEl = $("#contacts");

const me =
  (prompt("Enter your name") || "").trim() ||
  "User-" + Math.floor(Math.random() * 900 + 100);
document.title = "Chat - " + me;

const palette = ["#f2b84b", "#8fd3c1", "#f4a6a0", "#b9b4f0", "#9ec9f2", "#d9c28a"];
const colorOf = (key) => {
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return palette[h % palette.length];
};
const initials = (n) => n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
const time = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

let users = [];
let active = null;
const chats = {};

function renderContacts() {
  contactsEl.innerHTML = "";
  if (!users.length) {
    const li = document.createElement("li");
    li.style.cssText = "color:#9aa6c8;font-size:13px;padding:12px;line-height:1.6";
    li.textContent = "No one else is online. Open another tab to start chatting.";
    contactsEl.appendChild(li);
    return;
  }
  users.forEach((u) => {
    const list = chats[u.id] || [];
    const li = document.createElement("li");
    li.className = "contact" + (active && active.id === u.id ? " active" : "");
    li.innerHTML = '<div class="avatar"></div><div class="meta"><b></b><span></span></div>';
    const av = li.querySelector(".avatar");
    av.textContent = initials(u.name);
    av.style.background = colorOf(u.name);
    li.querySelector("b").textContent = u.name;
    li.querySelector("span").textContent = list.length ? list[list.length - 1].text : "Say hi";
    li.addEventListener("click", () => openChat(u));
    contactsEl.appendChild(li);
  });
}

function renderHeader() {
  const a = $("#headAvatar");
  if (!active) {
    $("#headName").textContent = "Pick a chat";
    a.textContent = "";
    a.style.background = "#e3e7ef";
    $("#status").textContent = "Choose someone from the list";
    $("#dot").classList.remove("on");
    input.disabled = true;
    return;
  }
  const online = users.some((u) => u.id === active.id);
  $("#headName").textContent = active.name;
  a.textContent = initials(active.name);
  a.style.background = colorOf(active.name);
  $("#dot").classList.toggle("on", online);
  $("#status").textContent = online ? "Online" : "Offline";
  input.disabled = !online;
}

function appendBubble(m) {
  const empty = messagesEl.querySelector(".empty");
  if (empty) empty.remove();
  const div = document.createElement("div");
  div.className = "msg " + (m.mine ? "me" : "them");
  const p = document.createElement("span");
  p.textContent = m.text;
  const ts = document.createElement("time");
  ts.textContent = m.time;
  div.append(p, ts);
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function renderMessages() {
  messagesEl.innerHTML = "";
  const list = active ? chats[active.id] || [] : [];
  if (!list.length) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = active
      ? "No messages yet. Say hi to " + active.name + "."
      : "Pick someone from the list to start chatting.";
    messagesEl.appendChild(p);
    return;
  }
  list.forEach(appendBubble);
}

function openChat(u) {
  stopTyping();
  hideTyping();
  active = u;
  renderHeader();
  renderMessages();
  renderContacts();
  input.focus();
}

socket.on("connect", () => socket.emit("join", me));
socket.on("disconnect", () => {
  users = [];
  renderContacts();
  renderHeader();
});
socket.on("users", (list) => {
  users = list.filter((u) => u.id !== socket.id);
  renderContacts();
  renderHeader();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text || !active) return;
  const m = { text, mine: true, time: time() };
  (chats[active.id] = chats[active.id] || []).push(m);
  appendBubble(m);
  socket.emit("sendMessage", { to: active.id, text, time: m.time });
  stopTyping();
  input.value = "";
  renderContacts();
});

socket.on("newMessage", ({ from, text, time: t }) => {
  const m = { text, mine: false, time: t };
  (chats[from] = chats[from] || []).push(m);
  if (active && active.id === from) {
    hideTyping();
    appendBubble(m);
  }
  renderContacts();
});

let typingTimer;
let typingTo = null;

function stopTyping() {
  clearTimeout(typingTimer);
  if (typingTo) {
    socket.emit("stopTyping", { to: typingTo });
    typingTo = null;
  }
}

input.addEventListener("input", () => {
  if (!active) return;
  if (typingTo !== active.id) {
    stopTyping();
    typingTo = active.id;
    socket.emit("typing", { to: active.id });
  }
  clearTimeout(typingTimer);
  typingTimer = setTimeout(stopTyping, 1200);
});

let hideTimer;
function hideTyping() {
  clearTimeout(hideTimer);
  typingEl.classList.remove("show");
}

socket.on("typing", ({ from, sender }) => {
  if (!active || active.id !== from) return;
  typingText.textContent = sender + " is typing";
  typingEl.classList.add("show");
  clearTimeout(hideTimer);
  hideTimer = setTimeout(hideTyping, 3000);
});
socket.on("stopTyping", ({ from }) => {
  if (active && active.id === from) hideTyping();
});

renderContacts();
renderHeader();
renderMessages();
