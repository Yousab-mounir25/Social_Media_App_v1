import { CommentModel } from "../../DB/model/comment.model.js";
import { IComment } from "../interface/comment.interface.js";
import { DatabaseRepository } from "./base.repository.js";

export class CommentRepository extends DatabaseRepository<IComment>{
    constructor(){ 
        super(CommentModel)
    }
}