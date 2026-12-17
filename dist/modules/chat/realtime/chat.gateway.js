"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatGateway = exports.ChatGateway = void 0;
const chat_events_js_1 = require("./chat.events.js");
class ChatGateway {
    chatEvent;
    constructor() {
        this.chatEvent = chat_events_js_1.chatEvent;
    }
    registerEvents = (socket, io) => {
        socket.on("sendMessage", async (data) => {
            await this.chatEvent.sendMessage(data, socket, io);
        });
    };
}
exports.ChatGateway = ChatGateway;
exports.chatGateway = new ChatGateway();
