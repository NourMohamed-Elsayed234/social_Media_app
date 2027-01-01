import { App, FirebaseError } from "firebase-admin";
import { initializeApp } from "firebase-admin/app";
import { cert } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";
import { redisConnection } from "../../common/services/radis.service"
import { env } from "../../config/env.service";
import { dataBaseRepository } from "../../database/Repository/dataBaseRepository";
import { ICreateNotificationInput, INotification } from "../../common/interFace/notification.interface";
import { NotificationModel } from "../../database/model/notification.model";
import { NotFoundException } from "../../common/exeptions/error.exeption";

export class NotificationService {
private notificationRepository:dataBaseRepository<INotification>
  private client:App
    constructor(){
this.notificationRepository = new dataBaseRepository<INotification>(NotificationModel)
this.client = initializeApp({
 credential: cert(JSON.parse(env.FIREBASE_SERVICE_ACCOUNT))});

}
async sendNotfication({
token,
notification,
}: {
token: string;
notification: { title: string; body: string; imageUrl?: string };
}) {
return await getMessaging(this.client).send({token,notification,});
}
private key(userId: string) {
    return `user:FCM:${userId}`;
}

async addFCM(userId: string, FCMToken: string) {
    return await redisConnection.sAdd(this.key(userId), FCMToken);
}

async getFCMs(userId: string) {
    return await redisConnection.sMembers(this.key(userId));
}
async removeFCM(userId: string, FCMToken: string) {
    return await redisConnection.sRem(this.key(userId), FCMToken)
}
async sendNotifications({ userId, tokens, notification }: {
    userId: string;
    tokens: string[];
    notification: { title: string; body: string; imageUrl?: string };
}) {
    const results = await Promise.allSettled(
        tokens.map((token) => this.sendNotfication({ token, notification }))
    )

   await Promise.all(
    results.map(async (r, i) => {
        if (r.status !== "rejected") return;

        const reason = r.reason;
        if (!(reason instanceof FirebaseError)) return;

        if (
            reason.code === "messaging/registration-token-not-registered" ||
            reason.code === "messaging/invalid-argument"
        ) {
            await this.removeFCM(userId, tokens[i] as string);
        }
    })
)

    return results;
}

async createNotification(input:ICreateNotificationInput ){
   const notification = await this.notificationRepository.create({
    userId: input.userId,
    senderId: input.senderId ?? null,
    type: input.type,
    title: input.title,
    body: input.body,
    entityId: input.entityId ?? null,
    isSeen: false,
    seenAt: null,
    isDeleted: false,
    deletedAt: null,
  })
  const tokens = await this.getFCMs(input.userId)
  if(tokens.length > 0){
    await this.sendNotifications({
        userId: input.userId,
        tokens,
        notification:{
            title: input.title,
            body: input.body
        }
    })
  }
  return notification
}
async getmyNotifications(userId:string):Promise<{notifications:INotification[],unseenCount:number}>{
    const notifications = await this.notificationRepository.findAll({filter:{userId},options:{sort:{createdAt:-1},populate:{path:"senderId",select:"username profilePic"}}
    })
    const unseenCount = notifications.filter((n)=>!n.isSeen).length
    return {notifications,unseenCount}
}
async MarkAsSeen(userId:string,notificationId:string):Promise<INotification | null>{
    const update = await this.notificationRepository.update({
    filter: { _id: notificationId, userId },
    update: { isSeen: true, seenAt: new Date() },
  })
    if(!update){
        throw new NotFoundException("notification not found")
    }
    return update
}

async MarkAllSeen(userId:string):Promise<{modifiedCount:number | null}>{
    const update = await this.notificationRepository.updateMany({filter:{userId,isSeen:false,isDeleted:{$ne:true}},update:{$set:{isSeen:true,seenAt:new Date()}}})
    if(!update){
        throw new NotFoundException("notification not found")
    }
    return {
        modifiedCount:update.modifiedCount
    }
}

async deleteNotification(userId:string,notificationId:string):Promise<INotification | null>{
    const deleteNotification = await this.notificationRepository.update({
    filter: { _id: notificationId, userId,isDeleted:{$ne:true} },
    update: { isDeleted: true, deletedAt: new Date() },
  })
    if(!deleteNotification){
        throw new NotFoundException("notification not found")
    }
    return deleteNotification
}
}
 
export const notificationService = new NotificationService()
