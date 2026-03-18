const ws = new WebSocket("ws://localhost:8080");
const chat = document.getElementById("chat");

ws.onmessage = (event) => {
    const li = document.createElement("li");
    li.textContent = event.data;
    chat.appendChild(li);
    chat.scrollTop = chat.scrollHeight; // add for auto scroll to latest message
};

function setName() {
    const nameInput = document.getElementById("name");
    const name = nameInput.value.trim();
    if (!name) return alert("Please enter your name!");

    ws.send(name); // send the name to server

    document.getElementById("nameDiv").style.display = "none";
    document.getElementById("chatDiv").style.display = "block";
}

function sendMsg() {
    const input = document.getElementById("msg");
    if (!input.value.trim()) return;
    ws.send(input.value);
    input.value = "";
}
