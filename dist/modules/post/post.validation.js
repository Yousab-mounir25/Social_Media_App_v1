"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.acceptFriendRequest = exports.createPost = void 0;
const zod_1 = __importDefault(require("zod"));
const validation_js_1 = require("../../common/utils/validation.js");
const post_enum_js_1 = require("../../common/enum/post.enum.js");
const createPost = (lang) => {
    return zod_1.default.object({
        body: zod_1.default.strictObject({
            mentions: zod_1.default.array(validation_js_1.generalValidationFields.id(lang)).min(1).max(5).optional(),
            allowShare: zod_1.default.coerce.boolean().default(true),
            content: zod_1.default.string().min(5).max(500000).optional(),
            privacy: zod_1.default.coerce.number().pipe(zod_1.default.enum(post_enum_js_1.PrivacyEnum)).default(post_enum_js_1.PrivacyEnum.PUBLIC)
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
        if (!Object.values(post_enum_js_1.PrivacyEnum).includes(data.body.privacy)) {
            ctx.addIssue({
                code: "custom",
                path: ["privacy"],
                message: "invalid privacy value"
            });
        }
    });
};
exports.createPost = createPost;
const acceptFriendRequest = (lang) => {
    return zod_1.default.object({
        params: zod_1.default.strictObject({
            friendRequestId: validation_js_1.generalValidationFields.id(lang),
        })
    });
};
exports.acceptFriendRequest = acceptFriendRequest;
