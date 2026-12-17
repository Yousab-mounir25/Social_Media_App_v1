"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatMessageModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const post_model_js_1 = require("./post.model.js");
const chatMessageSchema = new mongoose_1.default.Schema({
    chatId: { type: mongoose_1.default.Types.ObjectId, ref: "Chat", required: true },
    messageId: { type: mongoose_1.default.Types.ObjectId, ref: "ChatMessage" },
    mentions: [{ type: mongoose_1.default.Types.ObjectId, ref: "User" }],
    attachments: [String],
    content: { type: String, minlength: 2, maxlength: 50000, required: function () { return !this.attachments?.length; } },
    createdBy: { type: mongoose_1.default.Types.ObjectId, ref: "User", required: true },
    reactions: [post_model_js_1.reactionSchema],
    seenBy: [{
            at: { type: Date, required: true },
            by: { type: mongoose_1.default.Types.ObjectId, ref: "User", required: true }
        }]
}, {
    timestamps: true,
    strict: false,
    validateBeforeSave: true,
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    optimisticConcurrency: true,
});
chatMessageSchema.virtual("replies", {
    localField: "_id",
    foreignField: "messageId",
    ref: "ChatMessage",
});
exports.chatMessageModel = mongoose_1.default.models.ChatMessage || mongoose_1.default.model("ChatMessage", chatMessageSchema);
