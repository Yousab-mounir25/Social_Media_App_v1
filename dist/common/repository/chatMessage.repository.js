"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatMessageRepository = void 0;
const chatMessage_model_js_1 = require("../../DB/model/chatMessage.model.js");
const base_repository_js_1 = require("./base.repository.js");
class ChatMessageRepository extends base_repository_js_1.DatabaseRepository {
    constructor() {
        super(chatMessage_model_js_1.chatMessageModel);
    }
}
exports.ChatMessageRepository = ChatMessageRepository;
