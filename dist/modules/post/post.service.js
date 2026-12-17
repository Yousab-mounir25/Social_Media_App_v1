"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostService = void 0;
const cache_services_js_1 = require("../../common/services/cache.services.js");
const user_repository_js_1 = require("../../common/repository/user.repository.js");
const friendRequest_repository_js_1 = require("../../common/repository/friendRequest.repository.js");
const post_repository_js_1 = require("../../common/repository/post.repository.js");
const domain_exception_js_1 = require("../../common/exception/domain.exception.js");
const node_crypto_1 = require("node:crypto");
const objectId_js_1 = require("../../common/utils/objectId.js");
const node_fs_1 = __importDefault(require("node:fs"));
const post_enum_js_1 = require("../../common/enum/post.enum.js");
const populatePost = [
    {
        path: "createdBy",
        populate: [
            {
                path: "friends"
            }
        ]
    },
    {
        path: "mentions",
        populate: [{ path: "friends" }]
    },
    {
        path: "sharedBy",
        populate: [{ path: "friends" }]
    },
    {
        path: "reactions.createdBy",
        populate: [{ path: "friends" }]
    },
];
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
    getPrivacy(user) {
        return {
            $or: [
                { privacy: post_enum_js_1.PrivacyEnum.PUBLIC },
                { privacy: post_enum_js_1.PrivacyEnum.ONLY_ME, createdBy: user._id },
                { privacy: post_enum_js_1.PrivacyEnum.FRIENDS, createdBy: { $in: [user._id, ...user.friends] } },
            ]
        };
    }
    async getPost(postId, user) {
        const post = await this.postRepository.findOne({
            filter: {
                _id: postId,
                ...this.getPrivacy(user)
            },
            options: {
                populate: populatePost
            }
        });
        if (!post) {
            throw new domain_exception_js_1.NotFoundException("invalid post");
        }
        return post;
    }
    async create({ allowShare, privacy, content, mentions }, user, files = []) {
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
    async update({ postId }, { removeAttachments = [], removeMentions = [], allowShare, privacy, content, mentions = [] }, user, files = []) {
        if (mentions?.length && (await this.userRepository.find({ filter: { _id: { $in: mentions } } })).length != mentions.length) {
            throw new domain_exception_js_1.NotFoundException("some of mentioned accounts not exist");
        }
        const post = await this.postRepository.findOne({
            filter: { _id: postId, createdBy: user._id }
        });
        if (!post) {
            throw new domain_exception_js_1.NotFoundException("invalid post id");
        }
        removeAttachments = removeAttachments.filter(ele => post.attachments.includes(ele));
        const postAttachments = post.attachments.length + files?.length - removeAttachments?.length;
        if (postAttachments > 3) {
            throw new domain_exception_js_1.BadRequestException("you cant hold more than 3 files");
        }
        const postContent = content ?? post.content;
        if (!postContent?.length && postAttachments < 1) {
            throw new domain_exception_js_1.BadRequestException("Post cannot be empty");
        }
        let newAttachments = [];
        if (files?.length) {
            newAttachments = files.map(file => file.path);
        }
        const updatedPost = await this.postRepository.findOneAndUpdate({
            filter: { _id: postId,
                createdBy: user._id,
                $expr: {
                    $lte: [
                        {
                            $size: {
                                $setUnion: [
                                    {
                                        $setDifference: [
                                            "$attachments",
                                            removeAttachments
                                        ]
                                    },
                                    newAttachments
                                ]
                            }
                        },
                        3
                    ]
                }
            },
            update: [
                {
                    $set: {
                        content: postContent,
                        allowShare: allowShare ?? post.allowShare,
                        privacy: privacy ?? post.privacy,
                        mentions: {
                            $setUnion: [
                                {
                                    $setDifference: [
                                        "$mentions",
                                        removeMentions.map(ele => (0, objectId_js_1.toObjectId)(ele))
                                    ]
                                },
                                mentions.map(ele => (0, objectId_js_1.toObjectId)(ele))
                            ]
                        },
                        attachments: {
                            $setUnion: [
                                {
                                    $setDifference: [
                                        "$attachments",
                                        removeAttachments
                                    ]
                                },
                                newAttachments
                            ]
                        },
                    }
                }
            ]
        });
        if (!updatedPost) {
            if (newAttachments?.length) {
                for (const file of newAttachments) {
                    try {
                        await node_fs_1.default.promises.unlink(file);
                    }
                    catch (error) {
                        console.error("Error deleting file:", error);
                    }
                }
            }
            throw new domain_exception_js_1.NotFoundException("invalid Post");
        }
        if (removeAttachments?.length) {
            for (const file of removeAttachments) {
                try {
                    await node_fs_1.default.promises.unlink(file);
                }
                catch (error) {
                    console.error("Error deleting file:", error);
                }
            }
        }
        return updatedPost;
    }
    async list(user, { limit, page, search }) {
        return await this.postRepository.paginate({
            filter: {
                ...this.getPrivacy(user)
            },
            options: {
                populate: [{ path: "comments",
                        match: { commentId: { $exists: false } },
                        populate: [{ path: "replies", populate: [{ path: "replies" }] }] }]
            },
            limit,
            page
        });
    }
    async react(user, { postId }, { reaction }) {
        const post = await this.postRepository.findOneAndUpdate({
            filter: {
                _id: postId,
                ...this.getPrivacy(user),
            },
            update: [
                {
                    $set: {
                        reactions: {
                            $let: {
                                vars: {
                                    userReactions: {
                                        $filter: {
                                            input: '$reactions',
                                            as: 'item',
                                            cond: { $eq: ["$$item.createdBy", user._id] }
                                        }
                                    }
                                },
                                in: {
                                    $cond: [
                                        { $gt: [{ $size: "$$userReactions" }, 0] },
                                        {
                                            $cond: [
                                                { $eq: [{ $first: "$$userReactions.reaction" }, reaction] },
                                                {
                                                    $filter: {
                                                        input: "$reactions",
                                                        as: "item",
                                                        cond: { $ne: ["$$item.createdBy", user._id] }
                                                    }
                                                },
                                                {
                                                    $map: {
                                                        input: "$reactions",
                                                        as: "item",
                                                        in: {
                                                            $cond: [
                                                                { $eq: ["$$item.createdBy", user._id] },
                                                                {
                                                                    $mergeObjects: [
                                                                        "$$item",
                                                                        {
                                                                            reaction,
                                                                            updatedAt: "$$NOW"
                                                                        }
                                                                    ]
                                                                },
                                                                "$$item"
                                                            ]
                                                        }
                                                    }
                                                }
                                            ]
                                        },
                                        {
                                            $concatArrays: [
                                                "$reactions",
                                                [
                                                    {
                                                        createdBy: user._id,
                                                        reaction,
                                                        updatedAt: "$$NOW",
                                                        createdAt: "$$NOW"
                                                    }
                                                ]
                                            ]
                                        }
                                    ]
                                }
                            }
                        }
                    }
                }
            ],
            options: {
                populate: populatePost
            }
        });
        if (!post) {
            throw new domain_exception_js_1.NotFoundException("fail to find this post");
        }
        return post;
    }
}
exports.PostService = PostService;
exports.default = new PostService();
