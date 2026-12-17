import { chatMessageModel } from "../../DB/model/chatMessage.model.js";
import { IChatMessage } from "../interface/chat.interface.js";
import { DatabaseRepository } from "./base.repository.js";

export class ChatMessageRepository extends DatabaseRepository<IChatMessage>{
    constructor(){ 
        super(chatMessageModel)
    }
}