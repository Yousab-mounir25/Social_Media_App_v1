import z from "zod"
import { LanguageEnum } from "../../common/enum/security.enum.js"
import { generalValidationFields } from "../../common/utils/validation.js"
import { PrivacyEnum, ReactionEnum } from "../../common/enum/post.enum.js"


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


export const react = (lang:LanguageEnum)=>{
  return z.object({
    params:z.strictObject({
      postId:generalValidationFields.id(lang)
    }),
    body:z.strictObject({
      reaction:z.enum(ReactionEnum)
    })
  })
}
export const reactOnPost = (lang:LanguageEnum)=>{
  return z.strictObject({
   
      postId:generalValidationFields.id(lang),
      reaction:z.coerce.number().pipe(z.union([
        z.literal(ReactionEnum.HAPPY),
        z.literal(ReactionEnum.LIKE),
        z.literal(ReactionEnum.SAD),
        z.literal(ReactionEnum.LOVE),
      ]))

   
  })
}
export const getPost = (lang:LanguageEnum)=>{
  return z.strictObject({
      postId:generalValidationFields.id(lang)
  })
}


// get all posts
export const list = (lang:LanguageEnum)=>{
  return z.object({
    query:z.strictObject({
      page:z.coerce.number().min(1),
      limit  :z.coerce.number().min(1),
      search:z.string().optional()
      
    }),
  })
}

export const createPost = (lang:LanguageEnum)=>{
  return z.object({
    body:z.strictObject({
      mentions:z.array(generalValidationFields.id(lang)).min(1).max(5).optional(),
      allowShare:z.stringbool({truthy:["true"] , falsy:["false"]}).default(true), 
      content:z.string().min(5).max(500000).optional(),
      privacy:z.coerce.number().pipe(z.union([
        z.literal(PrivacyEnum.PUBLIC),
        z.literal(PrivacyEnum.ONLY_ME),
        z.literal(PrivacyEnum.FRIENDS),
      ])).default(PrivacyEnum.PUBLIC)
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

    // if(!Object.values(PrivacyEnum).includes(data.body.privacy)){
    //   ctx.addIssue({
    //     code:"custom",
    //     path:["privacy"],
    //     message:"invalid privacy value"
    //   })
    // }
  })
}
export const updatePost = (lang:LanguageEnum)=>{
  return z.object({
    params:z.strictObject({
      postId:generalValidationFields.id(lang)
    }),
    body:z.strictObject({
      mentions:z.array(generalValidationFields.id(lang)).min(1).max(5).optional(),
      removeMentions:z.array(generalValidationFields.id(lang)).min(1).optional(), // add remove mentions
      removeAttachments:z.array(z.string()).min(1).optional(), // add remove files
      allowShare:z.stringbool({truthy:["true"] , falsy:["false"]}).optional(), 
      content:z.string().min(5).max(500000).optional(),
      privacy:z.coerce.number().pipe(z.union([
        z.literal(PrivacyEnum.PUBLIC),
        z.literal(PrivacyEnum.ONLY_ME),
        z.literal(PrivacyEnum.FRIENDS),
      ])).optional()
    }),
    files: z.array(generalValidationFields.file(lang).optional()).optional()
  }).superRefine((data,ctx)=>{

    if(data.body.mentions?.length){
      data.body.mentions= [...new Set(data.body.mentions)]
    }
    if(data.body.removeMentions?.length){
      data.body.removeMentions= [...new Set(data.body.removeMentions)]
    }
    if(data.body.removeAttachments?.length){
      data.body.removeAttachments= [...new Set(data.body.removeAttachments)]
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