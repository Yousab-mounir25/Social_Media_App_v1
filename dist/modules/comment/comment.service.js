"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentService = exports.CommentService = void 0;
const cache_services_js_1 = require("../../common/services/cache.services.js");
const user_repository_js_1 = require("../../common/repository/user.repository.js");
const domain_exception_js_1 = require("../../common/exception/domain.exception.js");
const node_crypto_1 = require("node:crypto");
const comment_repository_js_1 = require("../../common/repository/comment.repository.js");
const post_service_js_1 = __importDefault(require("../post/post.service.js"));
class CommentService {
    cacheService;
    postService;
    userRepository;
    CommentRepository;
    constructor() {
        this.cacheService = cache_services_js_1.cacheService;
        this.postService = post_service_js_1.default;
        this.userRepository = new user_repository_js_1.UserRepository();
        this.CommentRepository = new comment_repository_js_1.CommentRepository();
    }
    async create({ postId, content, mentions }, user, files = []) {
        const post = await this.postService.getPost(postId, user);
        let attachments = [];
        const folderId = (0, node_crypto_1.randomUUID)();
        if (mentions?.length && (await this.userRepository.find({ filter: { _id: { $in: mentions } } })).length != mentions.length) {
            throw new domain_exception_js_1.NotFoundException("some of mentioned accounts not exist");
        }
        if (files?.length) {
            attachments = files.map(file => file.path);
        }
        const Comment = await this.CommentRepository.createOne({
            data: {
                postId,
                folderId,
                content,
                attachments,
                createdBy: user._id,
                mentions
            }
        });
        return Comment.toJSON();
    }
    async reply({ commentId, postId, content, mentions }, user, files = []) {
        const parentComment = await this.CommentRepository.findOne({
            filter: {
                _id: commentId
            },
            options: {
                populate: [{ path: "postId", match: { ...this.postService.getPrivacy(user) } }]
            }
        });
        if (!parentComment?.postId) {
            throw new domain_exception_js_1.NotFoundException("Fail to find the matching comment");
        }
        let attachments = [];
        const folderId = (0, node_crypto_1.randomUUID)();
        if (mentions?.length && (await this.userRepository.find({ filter: { _id: { $in: mentions } } })).length != mentions.length) {
            throw new domain_exception_js_1.NotFoundException("some of mentioned accounts not exist");
        }
        if (files?.length) {
            attachments = files.map(file => file.path);
        }
        const Comment = await this.CommentRepository.createOne({
            data: {
                postId,
                commentId,
                folderId,
                content,
                attachments,
                createdBy: user._id,
                mentions
            }
        });
        return Comment.toJSON();
    }
}
exports.CommentService = CommentService;
exports.commentService = new CommentService();
