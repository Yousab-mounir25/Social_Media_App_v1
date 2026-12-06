"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostModel = exports.reactionSchema = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const post_enum_js_1 = require("../../common/enum/post.enum.js");
exports.reactionSchema = new mongoose_1.default.Schema({
    createdBy: { type: mongoose_1.default.Types.ObjectId, ref: "User", required: true },
    reactions: { type: Number, enum: post_enum_js_1.ReactionEnum, },
}, {
    timestamps: true,
    strict: false,
    validateBeforeSave: true,
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    optimisticConcurrency: true,
});
const postSchema = new mongoose_1.default.Schema({
    folderId: { type: String, required: true },
    sharedBy: [{ type: mongoose_1.default.Types.ObjectId, ref: "User" }],
    mentions: [{ type: mongoose_1.default.Types.ObjectId, ref: "User" }],
    allowShare: { type: Boolean, default: true },
    attachments: [String],
    content: { type: String, min: 5, max: 500000, required: function () { return !this.attachments?.length; } },
    createdBy: { type: mongoose_1.default.Types.ObjectId, ref: "User", required: true },
    reactions: [exports.reactionSchema],
    privacy: { type: Number, enum: post_enum_js_1.PrivacyEnum, default: post_enum_js_1.PrivacyEnum.PUBLIC }
}, {
    timestamps: true,
    strict: false,
    validateBeforeSave: true,
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    optimisticConcurrency: true,
});
postSchema.virtual("comments", {
    localField: "_id",
    foreignField: "postId",
    ref: "Comment",
    justOne: true
});
exports.PostModel = mongoose_1.default.models.Post || mongoose_1.default.model("Post", postSchema);
