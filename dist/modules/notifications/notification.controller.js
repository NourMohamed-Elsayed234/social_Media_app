"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const success_exeption_1 = require("../../common/exeptions/success.exeption");
const notification_service_1 = require("./notification.service");
const middleware_auth_1 = require("../../common/middleware/middleware.auth");
const notification_enum_1 = require("../../common/enums/notification.enum");
const router = (0, express_1.Router)();
//for testing
router.post("/send", async (req, res) => {
    const { token } = req.body;
    await notification_service_1.notificationService.sendNotfication({
        token,
        notification: { title: "test", body: "test" },
    });
    return (0, success_exeption_1.successResponse)({ res, data: "notification sent" });
});
//for testing
router.post("/create-notification", middleware_auth_1.auth, async (req, res, next) => {
    try {
        const { userId, type, title, body, entityId } = req.body;
        const notification = await notification_service_1.notificationService.createNotification({
            userId: userId || req.userId,
            senderId: req.userId,
            type: type || notification_enum_1.NotificationType.login,
            title,
            body,
            entityId: entityId ?? null,
        });
        return (0, success_exeption_1.successResponse)({
            res,
            message: "notification created and sent successfully",
            data: notification,
        });
    }
    catch (error) {
        next(error);
    }
});
router.get("/get-notifications", middleware_auth_1.auth, async (req, res, next) => {
    let data = await notification_service_1.notificationService.getmyNotifications(req.userId);
    (0, success_exeption_1.successResponse)({ res, message: "notifications fetched successfully", data });
});
router.patch("/mark-as-seen/:id/seen", middleware_auth_1.auth, async (req, res, next) => {
    let data = await notification_service_1.notificationService.MarkAsSeen(req.userId, req.params.id);
    (0, success_exeption_1.successResponse)({ res, message: "notification marked as seen successfully", data });
});
router.patch("/mark-All-seen", middleware_auth_1.auth, async (req, res, next) => {
    let data = await notification_service_1.notificationService.MarkAllSeen(req.userId);
    (0, success_exeption_1.successResponse)({ res, message: "All notifications marked as seen successfully", data });
});
router.delete("/delete-notification/:id", middleware_auth_1.auth, async (req, res, next) => {
    let data = await notification_service_1.notificationService.deleteNotification(req.userId, req.params.id);
    (0, success_exeption_1.successResponse)({ res, message: "notification deleted successfully", data });
});
exports.default = router;
