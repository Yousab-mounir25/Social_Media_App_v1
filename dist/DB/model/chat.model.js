"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const chat_enum_js_1 = require("../../common/enum/chat.enum.js");
const chatSchema = new mongoose_1.default.Schema({
    participants: [{ type: mongoose_1.default.Types.ObjectId, ref: "User", required: true }],
    type: { type: Number, enum: chat_enum_js_1.ChatTypeEnum, default: chat_enum_js_1.ChatTypeEnum.INDIVIDUAL },
    groupImage: { type: String },
    groupName: { type: String, required: function () { return this.type == chat_enum_js_1.ChatTypeEnum.GROUP; } },
    createdBy: { type: mongoose_1.default.Types.ObjectId, ref: "User", required: true }
}, {
    timestamps: true,
    strict: false,
    validateBeforeSave: true,
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    optimisticConcurrency: true,
});
chatSchema.virtual("messages", {
    localField: "_id",
    foreignField: "chatId",
    ref: "ChatMessage",
});
exports.chatModel = mongoose_1.default.models.Chat || mongoose_1.default.model("Chat", chatSchema);
