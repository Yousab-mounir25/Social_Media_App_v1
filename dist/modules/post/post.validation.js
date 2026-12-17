"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.acceptFriendRequest = exports.updatePost = exports.createPost = exports.list = exports.getPost = exports.reactOnPost = exports.react = void 0;
const zod_1 = __importDefault(require("zod"));
const validation_js_1 = require("../../common/utils/validation.js");
const post_enum_js_1 = require("../../common/enum/post.enum.js");
const react = (lang) => {
    return zod_1.default.object({
        params: zod_1.default.strictObject({
            postId: validation_js_1.generalValidationFields.id(lang)
        }),
        body: zod_1.default.strictObject({
            reaction: zod_1.default.enum(post_enum_js_1.ReactionEnum)
        })
    });
};
exports.react = react;
const reactOnPost = (lang) => {
    return zod_1.default.strictObject({
        postId: validation_js_1.generalValidationFields.id(lang),
        reaction: zod_1.default.coerce.number().pipe(zod_1.default.union([
            zod_1.default.literal(post_enum_js_1.ReactionEnum.HAPPY),
            zod_1.default.literal(post_enum_js_1.ReactionEnum.LIKE),
            zod_1.default.literal(post_enum_js_1.ReactionEnum.SAD),
            zod_1.default.literal(post_enum_js_1.ReactionEnum.LOVE),
        ]))
    });
};
exports.reactOnPost = reactOnPost;
const getPost = (lang) => {
    return zod_1.default.strictObject({
        postId: validation_js_1.generalValidationFields.id(lang)
    });
};
exports.getPost = getPost;
const list = (lang) => {
    return zod_1.default.object({
        query: zod_1.default.strictObject({
            page: zod_1.default.coerce.number().min(1),
            limit: zod_1.default.coerce.number().min(1),
            search: zod_1.default.string().optional()
        }),
    });
};
exports.list = list;
const createPost = (lang) => {
    return zod_1.default.object({
        body: zod_1.default.strictObject({
            mentions: zod_1.default.array(validation_js_1.generalValidationFields.id(lang)).min(1).max(5).optional(),
            allowShare: zod_1.default.stringbool({ truthy: ["true"], falsy: ["false"] }).default(true),
            content: zod_1.default.string().min(5).max(500000).optional(),
            privacy: zod_1.default.coerce.number().pipe(zod_1.default.union([
                zod_1.default.literal(post_enum_js_1.PrivacyEnum.PUBLIC),
                zod_1.default.literal(post_enum_js_1.PrivacyEnum.ONLY_ME),
                zod_1.default.literal(post_enum_js_1.PrivacyEnum.FRIENDS),
            ])).default(post_enum_js_1.PrivacyEnum.PUBLIC)
        }),
        files: zod_1.default.array(validation_js_1.generalValidationFields.file(lang).optional()).optional()
    }).superRefine((data, ctx) => {
        if (!data.body?.content?.length && !data.files?.length) {
            ctx.addIssue({
                code: "custom",
                path: ['content'],
                message: "Content is required"
            });
        }
        if (data.body.mentions?.length) {
            data.body.mentions = [...new Set(data.body.mentions)];
        }
    });
};
exports.createPost = createPost;
const updatePost = (lang) => {
    return zod_1.default.object({
        params: zod_1.default.strictObject({
            postId: validation_js_1.generalValidationFields.id(lang)
        }),
        body: zod_1.default.strictObject({
            mentions: zod_1.default.array(validation_js_1.generalValidationFields.id(lang)).min(1).max(5).optional(),
            removeMentions: zod_1.default.array(validation_js_1.generalValidationFields.id(lang)).min(1).optional(),
            removeAttachments: zod_1.default.array(zod_1.default.string()).min(1).optional(),
            allowShare: zod_1.default.stringbool({ truthy: ["true"], falsy: ["false"] }).optional(),
            content: zod_1.default.string().min(5).max(500000).optional(),
            privacy: zod_1.default.coerce.number().pipe(zod_1.default.union([
                zod_1.default.literal(post_enum_js_1.PrivacyEnum.PUBLIC),
                zod_1.default.literal(post_enum_js_1.PrivacyEnum.ONLY_ME),
                zod_1.default.literal(post_enum_js_1.PrivacyEnum.FRIENDS),
            ])).optional()
        }),
        files: zod_1.default.array(validation_js_1.generalValidationFields.file(lang).optional()).optional()
    }).superRefine((data, ctx) => {
        if (data.body.mentions?.length) {
            data.body.mentions = [...new Set(data.body.mentions)];
        }
        if (data.body.removeMentions?.length) {
            data.body.removeMentions = [...new Set(data.body.removeMentions)];
        }
        if (data.body.removeAttachments?.length) {
            data.body.removeAttachments = [...new Set(data.body.removeAttachments)];
        }
    });
};
exports.updatePost = updatePost;
const acceptFriendRequest = (lang) => {
    return zod_1.default.object({
        params: zod_1.default.strictObject({
            friendRequestId: validation_js_1.generalValidationFields.id(lang),
        })
    });
};
exports.acceptFriendRequest = acceptFriendRequest;
