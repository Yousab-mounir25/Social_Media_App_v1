"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostService = void 0;
const cache_services_js_1 = require("../../common/services/cache.services.js");
const user_repository_js_1 = require("../../common/repository/user.repository.js");
const friendRequest_repository_js_1 = require("../../common/repository/friendRequest.repository.js");
const post_repository_js_1 = require("../../common/repository/post.repository.js");
const domain_exception_js_1 = require("../../common/exception/domain.exception.js");
const node_crypto_1 = require("node:crypto");
class PostService {
    cacheService;
    friendRequest;
    userRepository;
    postRepository;
    constructor() {
        this.cacheService = cache_services_js_1.cacheService;
        this.friendRequest = new friendRequest_repository_js_1.FriendRequestRepository();
        this.userRepository = new user_repository_js_1.UserRepository();
        this.postRepository = new post_repository_js_1.PostRepository();
    }
    async create({ allowShare, privacy, content, mentions }, user, files) {
        let attachments = [];
        const folderId = (0, node_crypto_1.randomUUID)();
        if (mentions?.length && (await this.userRepository.find({ filter: { _id: { $in: mentions } } })).length != mentions.length) {
            throw new domain_exception_js_1.NotFoundException("some of mentioned accounts not exist");
        }
        if (files?.length) {
            attachments = files.map(file => file.path);
        }
        const post = await this.postRepository.createOne({
            data: {
                folderId,
                content,
                attachments,
                allowShare,
                createdBy: user._id,
                privacy,
                mentions
            }
        });
        return post;
    }
}
exports.PostService = PostService;
exports.default = new PostService();
