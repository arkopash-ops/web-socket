import express from "express";
import { WebSocketServer } from "ws";

const app = express();
const PORT = 8080;

const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

const wss = new WebSocketServer({ server });

// Map to store each client’s name
const clientsMap = new Map();

wss.on("connection", (ws) => {
    ws.send("Enter your name:"); // Ask for name initially

    ws.on("message", (data: string) => {
        const message = data.toString();

        // If this client has not set a name yet, treat first message as name
        if (!clientsMap.has(ws)) {
            clientsMap.set(ws, message);
            ws.send(`Welcome ${message}! You can start chatting now.`);
            return;
        }

        const senderName = clientsMap.get(ws);

        // Broadcast message to all other clients
        wss.clients.forEach(client => {
            if (client.readyState === client.OPEN) {
                if (client === ws) {
                    client.send(`You: ${message}`);
                } else {
                    client.send(`${senderName}: ${message}`);
                }
            }
        });
    });

    ws.on("close", () => {
        clientsMap.delete(ws);
    });
});