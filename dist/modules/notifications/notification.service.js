"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationService = exports.NotificationService = void 0;
const firebase_admin_1 = require("firebase-admin");
const app_1 = require("firebase-admin/app");
const app_2 = require("firebase-admin/app");
const messaging_1 = require("firebase-admin/messaging");
const radis_service_1 = require("../../common/services/radis.service");
const env_service_1 = require("../../config/env.service");
const dataBaseRepository_1 = require("../../database/Repository/dataBaseRepository");
const notification_model_1 = require("../../database/model/notification.model");
const error_exeption_1 = require("../../common/exeptions/error.exeption");
class NotificationService {
    notificationRepository;
    client;
    constructor() {
        this.notificationRepository = new dataBaseRepository_1.dataBaseRepository(notification_model_1.NotificationModel);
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
    async createNotification(input) {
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
        });
        const tokens = await this.getFCMs(input.userId);
        if (tokens.length > 0) {
            await this.sendNotifications({
                userId: input.userId,
                tokens,
                notification: {
                    title: input.title,
                    body: input.body
                }
            });
        }
        return notification;
    }
    async getmyNotifications(userId) {
        const notifications = await this.notificationRepository.findAll({ filter: { userId }, options: { sort: { createdAt: -1 }, populate: { path: "senderId", select: "username profilePic" } }
        });
        const unseenCount = notifications.filter((n) => !n.isSeen).length;
        return { notifications, unseenCount };
    }
    async MarkAsSeen(userId, notificationId) {
        const update = await this.notificationRepository.update({
            filter: { _id: notificationId, userId },
            update: { isSeen: true, seenAt: new Date() },
        });
        if (!update) {
            throw new error_exeption_1.NotFoundException("notification not found");
        }
        return update;
    }
    async MarkAllSeen(userId) {
        const update = await this.notificationRepository.updateMany({ filter: { userId, isSeen: false, isDeleted: { $ne: true } }, update: { $set: { isSeen: true, seenAt: new Date() } } });
        if (!update) {
            throw new error_exeption_1.NotFoundException("notification not found");
        }
        return {
            modifiedCount: update.modifiedCount
        };
    }
    async deleteNotification(userId, notificationId) {
        const deleteNotification = await this.notificationRepository.update({
            filter: { _id: notificationId, userId, isDeleted: { $ne: true } },
            update: { isDeleted: true, deletedAt: new Date() },
        });
        if (!deleteNotification) {
            throw new error_exeption_1.NotFoundException("notification not found");
        }
        return deleteNotification;
    }
}
exports.NotificationService = NotificationService;
exports.notificationService = new NotificationService();
