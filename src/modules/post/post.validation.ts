import z from "zod"
import { LanguageEnum } from "../../common/enum/security.enum.js"
import { generalValidationFields } from "../../common/utils/validation.js"
import { PrivacyEnum } from "../../common/enum/post.enum.js"


/**
 *    content:string,
         attachments:string[],
         mentions?:mongoose.Types.ObjectId[] | IUser[],
         reaction:IReaction[],
         privacy:PrivacyEnum,
         sharedBy:mongoose.Types.ObjectId[] | IUser[],
         allowShare:Boolean,
         createdBy:mongoose.Types.ObjectId | IUser,
         createdAt?:Date,
         updatedAt?:Date
 */



export const createPost = (lang:LanguageEnum)=>{
  return z.object({
    body:z.strictObject({
      mentions:z.array(generalValidationFields.id(lang)).min(1).max(5).optional(),
      allowShare:z.coerce.boolean().default(true),
      content:z.string().min(5).max(500000).optional(),
      privacy:z.coerce.number().pipe(z.enum(PrivacyEnum)).default(PrivacyEnum.PUBLIC)
    }),
    files: z.array(generalValidationFields.file(lang).optional()).optional()
  }).superRefine((data,ctx)=>{

    if(!data.body?.content?.length && ! data.files?.length){
      ctx.addIssue({
        code:"custom",
        path:['content'],
        message:"Content is required"
      })
    }

    if(data.body.mentions?.length){
      data.body.mentions= [...new Set(data.body.mentions)]
    }

    if(!Object.values(PrivacyEnum).includes(data.body.privacy)){
      ctx.addIssue({
        code:"custom",
        path:["privacy"],
        message:"invalid privacy value"
      })
    }
  })
}


export const acceptFriendRequest = (lang:LanguageEnum)=>{
  return z.object({
    params:z.strictObject({
      friendRequestId:generalValidationFields.id(lang),
    })
  })
}