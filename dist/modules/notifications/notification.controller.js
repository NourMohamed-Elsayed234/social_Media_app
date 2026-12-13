"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const success_exeption_1 = require("../../common/exeptions/success.exeption");
const notification_service_1 = require("./notification.service");
const middleware_auth_1 = require("../../common/middleware/middleware.auth");
const router = (0, express_1.Router)();
//for testing
// router.post("/send-notification",async(req:Request,res:Response)=>{
// let {token } = req.body
//   await  notificationService.sendNotfication({token,notification:{title:"test",body:"test"}})
//   return successResponse({res,data:"notification sent"})
// })
router.post("/token", middleware_auth_1.auth, async (req, res) => {
    const { FCMToken } = req.body;
    await notification_service_1.notificationService.addFCM(req.userId, FCMToken);
    (0, success_exeption_1.successResponse)({ res, data: "token added" });
});
router.post("/send", middleware_auth_1.auth, async (req, res) => {
    const tokens = await notification_service_1.notificationService.getFCMs(req.userId);
    if (!tokens.length) {
        return (0, success_exeption_1.successResponse)({ res, data: "no tokens found" });
    }
    await notification_service_1.notificationService.sendNotifications({ userId: req.userId, tokens, notification: { title: "test", body: "test" }, });
    return (0, success_exeption_1.successResponse)({ res, data: "notifications sent" });
});
exports.default = router;
