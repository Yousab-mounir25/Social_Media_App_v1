"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatService = exports.ChatService = void 0;
const chat_enum_js_1 = require("../../common/enum/chat.enum.js");
const domain_exception_js_1 = require("../../common/exception/domain.exception.js");
const chat_repository_js_1 = require("../../common/repository/chat.repository.js");
const chatMessage_repository_js_1 = require("../../common/repository/chatMessage.repository.js");
const user_repository_js_1 = require("../../common/repository/user.repository.js");
const cache_services_js_1 = require("../../common/services/cache.services.js");
class ChatService {
    cacheService;
    userRepository;
    chatRepository;
    chatMessageRepository;
    constructor() {
        this.cacheService = cache_services_js_1.cacheService;
        this.userRepository = new user_repository_js_1.UserRepository();
        this.chatRepository = new chat_repository_js_1.ChatRepository();
        this.chatMessageRepository = new chatMessage_repository_js_1.ChatMessageRepository();
    }
    async sendMessage({ content, sendTo }, user) {
        console.log({ content, sendTo, senderId: user._id });
        const friend = await this.userRepository.findOne({
            filter: {
                _id: sendTo,
                friends: { $elemMatch: { $eq: user._id } },
            },
        });
        if (!friend) {
            throw new domain_exception_js_1.NotFoundException("Can not find this Friend");
        }
        let chat = await this.chatRepository.findOne({
            filter: {
                participants: { $all: [friend._id, user._id] },
                type: chat_enum_js_1.ChatTypeEnum.INDIVIDUAL,
            },
        });
        if (!chat) {
            chat = await this.chatRepository.createOne({
                data: {
                    participants: [friend._id, user._id],
                    type: chat_enum_js_1.ChatTypeEnum.INDIVIDUAL,
                    createdBy: user._id,
                },
            });
        }
        const message = await this.chatMessageRepository.createOne({
            data: {
                content,
                createdBy: user._id,
                chatId: chat._id,
            },
        });
        return message.toJSON();
    }
    async getOvoChat(user, { limit, page, friendId }) {
        let chat = await this.chatRepository.findOne({
            filter: {
                participants: { $all: [friendId, user._id] },
                type: chat_enum_js_1.ChatTypeEnum.INDIVIDUAL,
            },
        });
        if (!chat) {
            throw new domain_exception_js_1.NotFoundException("invalid chat");
        }
        return await this.chatMessageRepository.paginate({
            filter: {
                chatId: chat._id
            },
            options: {
                populate: [
                    {
                        path: "createdBy",
                        select: "firstName lastName image"
                    },
                ],
                sort: {
                    createdAt: -1
                }
            },
            limit,
            page,
        });
    }
}
exports.ChatService = ChatService;
exports.chatService = new ChatService();
