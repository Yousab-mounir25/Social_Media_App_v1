"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatEvent = exports.ChatEvent = void 0;
const chat_service_js_1 = require("../chat.service.js");
const realtime_services_js_1 = require("../../../common/services/realtime.services.js");
class ChatEvent {
    chatService;
    realTimeService;
    constructor() {
        this.chatService = chat_service_js_1.chatService;
        this.realTimeService = realtime_services_js_1.realTimeService;
    }
    sendMessage = async ({ content, sendTo }, socket, io) => {
        try {
            const result = await this.chatService.sendMessage({ content, sendTo }, socket.data.user);
            const senderIds = await this.realTimeService.getSocket({ userId: socket.data.user._id });
            const receiverIds = await this.realTimeService.getSocket({ userId: sendTo });
            if (senderIds?.length) {
                io.to(senderIds).emit("successMessage", { content, sendTo });
            }
            if (receiverIds?.length) {
                socket.to(receiverIds).emit("newMessage", { content, from: socket.data.user });
            }
        }
        catch (error) {
            socket.emit("custom_error", error);
        }
    };
}
exports.ChatEvent = ChatEvent;
exports.chatEvent = new ChatEvent();
