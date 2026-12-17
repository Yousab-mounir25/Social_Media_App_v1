import { chatModel } from "../../DB/model/chat.model.js";
import { IChat } from "../interface/chat.interface.js";
import { DatabaseRepository } from "./base.repository.js";

export class ChatRepository extends DatabaseRepository<IChat>{
    constructor(){ 
        super(chatModel)
    }
}