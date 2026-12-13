import { App, FirebaseError } from "firebase-admin";
import { initializeApp } from "firebase-admin/app";
import { cert } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";
import { redisConnection } from "../../common/services/radis.service"
import {readFileSync} from "fs"
import { resolve } from "path";
import { env } from "../../config/env.service";


export class NotificationService {
  private client:App
    constructor(){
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

}
 
export const notificationService = new NotificationService()
