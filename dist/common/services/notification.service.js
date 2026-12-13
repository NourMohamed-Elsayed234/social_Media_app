"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationService = exports.NotificationService = void 0;
const app_1 = require("firebase-admin/app");
const app_2 = require("firebase-admin/app");
const messaging_1 = require("firebase-admin/messaging");
const fs_1 = require("fs");
const path_1 = require("path");
class NotificationService {
    client;
    constructor() {
        this.client = (0, app_1.initializeApp)({
            credential: (0, app_2.cert)(JSON.parse((0, fs_1.readFileSync)((0, path_1.resolve)("./src/config/social-media-app-515813-firebase-adminsdk-fbsvc-2e7ed1abc8.json")))),
        });
    }
    async sendNotfication({ token, notification, }) {
        return await (0, messaging_1.getMessaging)(this.client).send({ token, notification, });
    }
}
exports.NotificationService = NotificationService;
exports.notificationService = new NotificationService();
