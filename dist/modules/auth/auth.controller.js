"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_service_1 = __importDefault(require("./auth.service"));
const validation_service_1 = require("../../common/services/validation.service");
const auth_validation_1 = require("./auth.validation");
const success_exeption_1 = require("../../common/exeptions/success.exeption");
const middleware_auth_1 = require("../../common/middleware/middleware.auth");
const multer_1 = require("../../common/utils/multer");
const multer_enum_1 = require("../../common/enums/multer.enum");
const router = (0, express_1.Router)();
router.post("/sighUp", (0, multer_1.upload)({ storagekey: multer_enum_1.multerEnum.MemoryStorage }).single("image"), (0, validation_service_1.validation)(auth_validation_1.sighUpSchema), async (req, res) => {
    let data = await auth_service_1.default.sighUp(req.body, req.file);
    (0, success_exeption_1.successResponse)({ res, message: "sighUP succssfully", data });
});
router.post("/login", (0, validation_service_1.validation)(auth_validation_1.loginSchema), async (req, res) => {
    let data = await auth_service_1.default.login(req.body);
    (0, success_exeption_1.successResponse)({ res, message: "login succssfully", data });
});
router.get("/get-user-by-id", middleware_auth_1.auth, async (req, res) => {
    let data = await auth_service_1.default.getUserById(req.userId);
    (0, success_exeption_1.successResponse)({ res, message: "done", data });
});
router.get("/varfiy-account", async (req, res) => {
    let data = await auth_service_1.default.varfiyAccount(req.query);
    (0, success_exeption_1.successResponse)({ res, message: "account varified", data });
});
router.post("/gnreate-new-access-token", async (req, res) => {
    let accesstoken = await auth_service_1.default.gnreateAccessToken(req.body);
    (0, success_exeption_1.successResponse)({ res, message: "new access token", data: accesstoken });
});
router.post("/log-out", middleware_auth_1.auth, async (req, res) => {
    const authHeader = req.headers.authorization;
    const token = authHeader.split(" ")[1];
    let data = await auth_service_1.default.logOut(token);
    (0, success_exeption_1.successResponse)({ res, data });
});
router.post("/forget-password", middleware_auth_1.auth, async (req, res, next) => {
    const data = await auth_service_1.default.forgetPssword(req.body.email);
    (0, success_exeption_1.successResponse)({ res, message: data.message, data });
});
router.post("/reset-password", middleware_auth_1.auth, async (req, res, next) => {
    const data = await auth_service_1.default.resetPassword(req.body);
    (0, success_exeption_1.successResponse)({ res, message: data.message, data });
});
router.post("/loginWithGmail", async (req, res, next) => {
    const { idToken } = req.body;
    let data = await auth_service_1.default.sighUpandLoginWithGoogle(idToken);
    (0, success_exeption_1.successResponse)({ res, message: "done", data });
});
exports.default = router;
