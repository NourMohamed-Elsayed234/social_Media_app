"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationService = exports.NotificationService = void 0;
const firebase_admin_1 = require("firebase-admin");
const app_1 = require("firebase-admin/app");
const app_2 = require("firebase-admin/app");
const messaging_1 = require("firebase-admin/messaging");
const radis_service_1 = require("../../common/services/radis.service");
const env_service_1 = require("../../config/env.service");
class NotificationService {
    client;
    constructor() {
        this.client = (0, app_1.initializeApp)({
            credential: (0, app_2.cert)(JSON.parse(env_service_1.env.FIREBASE_SERVICE_ACCOUNT))
        });
    }
    async sendNotfication({ token, notification, }) {
        return await (0, messaging_1.getMessaging)(this.client).send({ token, notification, });
    }
    key(userId) {
        return `user:FCM:${userId}`;
    }
    async addFCM(userId, FCMToken) {
        return await radis_service_1.redisConnection.sAdd(this.key(userId), FCMToken);
    }
    async getFCMs(userId) {
        return await radis_service_1.redisConnection.sMembers(this.key(userId));
    }
    async removeFCM(userId, FCMToken) {
        return await radis_service_1.redisConnection.sRem(this.key(userId), FCMToken);
    }
    async sendNotifications({ userId, tokens, notification }) {
        const results = await Promise.allSettled(tokens.map((token) => this.sendNotfication({ token, notification })));
        await Promise.all(results.map(async (r, i) => {
            if (r.status !== "rejected")
                return;
            const reason = r.reason;
            if (!(reason instanceof firebase_admin_1.FirebaseError))
                return;
            if (reason.code === "messaging/registration-token-not-registered" ||
                reason.code === "messaging/invalid-argument") {
                await this.removeFCM(userId, tokens[i]);
            }
        }));
        return results;
    }
}
exports.NotificationService = NotificationService;
exports.notificationService = new NotificationService();
