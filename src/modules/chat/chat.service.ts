import { ChatTypeEnum } from "../../common/enum/chat.enum.js";
import { NotFoundException } from "../../common/exception/domain.exception.js";
import { IChatMessage } from "../../common/interface/chat.interface.js";
import { IPaginate } from "../../common/interface/paginate.interface.js";
import { ChatRepository } from "../../common/repository/chat.repository.js";
import { ChatMessageRepository } from "../../common/repository/chatMessage.repository.js";
import { UserRepository } from "../../common/repository/user.repository.js";
import {
  cacheService,
  CacheService,
} from "../../common/services/cache.services.js";
import { HChatMessage } from "../../DB/model/chatMessage.model.js";
import { HUser } from "../../DB/model/user.model.js";
import { ListPostDTO } from "../post/DTO/post.dto.js";

export class ChatService {
  private readonly cacheService: CacheService;
  private readonly userRepository: UserRepository;
  private chatRepository: ChatRepository;
  private chatMessageRepository: ChatMessageRepository;
  constructor() {
    this.cacheService = cacheService;
    this.userRepository = new UserRepository();
    this.chatRepository = new ChatRepository();
    this.chatMessageRepository = new ChatMessageRepository();
  }
  async sendMessage(
    { content, sendTo }: { content: string; sendTo: string },
    user: HUser,
  ): Promise<IChatMessage> {
    console.log({ content, sendTo, senderId: user._id });
    const friend = await this.userRepository.findOne({
      filter: {
        _id: sendTo,
        friends: { $elemMatch: { $eq: user._id } },
      },
    });
    if (!friend) {
      throw new NotFoundException("Can not find this Friend");
    }
    //check if exitsts chat instance before
    let chat = await this.chatRepository.findOne({
      filter: {
        participants: { $all: [friend._id, user._id] }, //Array contains ALL specified values
        type: ChatTypeEnum.INDIVIDUAL,
      },
    });
    if (!chat) {
      //there is no chat between them before , so--> create a chat
      chat = await this.chatRepository.createOne({
        data: {
          participants: [friend._id, user._id], //Array contains ALL specified values
          type: ChatTypeEnum.INDIVIDUAL,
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
  async getOvoChat(
    user: HUser,
    { limit, page ,friendId }: ListPostDTO["query"]&{friendId:string},
  ): Promise<IPaginate<HChatMessage>> {
    //check if chat exists
    let chat = await this.chatRepository.findOne({
      filter: {
        participants: { $all: [ friendId ,user._id] }, //Array contains ALL specified values
        type: ChatTypeEnum.INDIVIDUAL,
      },
    });

    if(!chat){
        throw new NotFoundException("invalid chat")
    }

    return await this.chatMessageRepository.paginate({
      filter: {
        chatId:chat._id
      },
      options: {
        populate: [
          {
            path: "createdBy",
            select:"firstName lastName image"
          },
        ],
        sort:{
            createdAt:-1 // from the newest messages to old
        }
      },
      limit,
      page,
    });
  }
}

export const chatService = new ChatService();
