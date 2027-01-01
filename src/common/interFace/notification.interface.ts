import { Types } from "mongoose";
import { NotificationType } from "../enums/notification.enum";



export interface INotification{
 _id?:Types.ObjectId | string
 userId:Types.ObjectId | string
 senderId:Types.ObjectId | string | null
 type:NotificationType
 title:string
body:string
entityId?:Types.ObjectId | string |null
isSeen?:boolean
seenAt?:Date |null
isDeleted?:boolean
deletedAt?:Date |null
createdAt?:Date
updatedAt?:Date
}

export interface ICreateNotificationInput {
  userId: string;
  senderId?: string | null;
  type: NotificationType;
  title: string;
  body: string;
  entityId?: string | null;
}
