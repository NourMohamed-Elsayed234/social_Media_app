"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const middleware_auth_1 = require("../../common/middleware/middleware.auth");
const router = (0, express_1.Router)();
const user_service_1 = __importDefault(require("./user.service"));
const success_exeption_1 = require("../../common/exeptions/success.exeption");
const validation_service_1 = require("../../common/services/validation.service");
const user_validation_1 = require("./user.validation");
router.get("/get-profile", middleware_auth_1.auth, async (req, res, next) => {
    const data = await user_service_1.default.getProfile(req.userId);
    (0, success_exeption_1.successResponse)({ res, message: "done", data });
});
router.patch("/update-profile", (0, validation_service_1.validation)(user_validation_1.UserSchema), middleware_auth_1.auth, async (req, res, next) => {
    const data = await user_service_1.default.updateProfile(req.userId, req.body);
    (0, success_exeption_1.successResponse)({ res, message: "profile updated successfully", data });
});
router.patch("/follow/:targetId", middleware_auth_1.auth, async (req, res, next) => {
    const currentUserId = req.userId;
    const data = await user_service_1.default.toggleFollow(currentUserId, req.params.targetId);
    (0, success_exeption_1.successResponse)({ res, message: data.message, data });
});
router.get("/search", middleware_auth_1.auth, async (req, res, next) => {
    const currentUserId = req.userId;
    const data = await user_service_1.default.sarchUsers(currentUserId, req.query.q);
    (0, success_exeption_1.successResponse)({ res, message: "users fetched successfully", data });
});
router.get("/suggestions", middleware_auth_1.auth, async (req, res, next) => {
    const currentUserId = req.userId;
    const data = await user_service_1.default.getSuggestions(currentUserId);
    (0, success_exeption_1.successResponse)({ res, message: "suggestions fetched successfully", data });
});
router.patch("/toggle-privacy", middleware_auth_1.auth, async (req, res, next) => {
    const currentUserId = req.userId;
    const data = await user_service_1.default.togglePrivacy(currentUserId);
    (0, success_exeption_1.successResponse)({ res, message: "privacy toggled", data });
});
router.delete("/delete-account", middleware_auth_1.auth, async (req, res, next) => {
    let data = await user_service_1.default.deleteAccount(req.userId);
    (0, success_exeption_1.successResponse)({ res, message: "account deleted successfully", data });
});
exports.default = router;
