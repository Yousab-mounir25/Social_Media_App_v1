"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const post_model_js_1 = require("./post.model.js");
const commentSchema = new mongoose_1.default.Schema({
    folderId: { type: String, required: true },
    mentions: [{ type: mongoose_1.default.Types.ObjectId, ref: "User" }],
    attachments: [String],
    content: { type: String, min: 5, max: 50000, required: function () { return !this.attachments?.length; } },
    createdBy: { type: mongoose_1.default.Types.ObjectId, ref: "User", required: true },
    reactions: [post_model_js_1.reactionSchema],
    postId: { type: mongoose_1.default.Types.ObjectId, ref: "Post", required: true },
    commentId: { type: mongoose_1.default.Types.ObjectId, ref: "Comment" },
}, {
    timestamps: true,
    strict: false,
    validateBeforeSave: true,
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    optimisticConcurrency: true,
});
commentSchema.virtual("replies", {
    localField: "_id",
    foreignField: "commentId",
    ref: "Comment",
    justOne: true
});
exports.CommentModel = mongoose_1.default.models.Comment || mongoose_1.default.model("Comment", commentSchema);
