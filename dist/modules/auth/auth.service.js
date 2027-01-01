"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthApplication = void 0;
const error_exeption_1 = require("../../common/exeptions/error.exeption");
const incerption_service_1 = require("../../common/services/incerption.service");
const token_service_1 = require("../../common/services/token.service");
const user_model_1 = require("../../database/model/user.model");
const dataBaseRepository_1 = require("../../database/Repository/dataBaseRepository");
const radis_service_1 = require("../../common/services/radis.service");
const email_service_1 = require("../../common/services/email.service");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_service_1 = require("../../config/env.service");
const google_auth_library_1 = require("google-auth-library");
const user_enum_1 = require("../../common/enums/user.enum");
const user_enum_2 = require("../../common/enums/user.enum");
const cloude_service_1 = require("../../common/services/cloude.service");
const notification_service_1 = require("../notifications/notification.service");
class AuthApplication {
    authRopository;
    notificationService;
    constructor() {
        this.authRopository = new dataBaseRepository_1.dataBaseRepository(user_model_1.UserModel);
        this.notificationService = notification_service_1.notificationService;
    }
    async login(data) {
        let { email, password, FCM } = data;
        let existUser = await this.authRopository.findOne({ filter: { email, includeDeleted: true } });
        if (!existUser) {
            throw new error_exeption_1.NotFoundException("user not found");
        }
        if (existUser.isDeleted) {
            throw new error_exeption_1.BadRequestException("this account has been deleted");
        }
        if (!existUser.isVarified) {
            throw new error_exeption_1.BadRequestException("user not varified ,cheack your email for OTP");
        }
        let matchPassword = await (0, incerption_service_1.genrateCompare)({ plainText: password, hashedText: existUser.password });
        if (!matchPassword) {
            throw new error_exeption_1.NotFoundException("password not match");
        }
        const userId = String(existUser._id);
        if (FCM) {
            await this.notificationService.addFCM(userId, FCM);
        }
        const tokens = await this.notificationService.getFCMs(userId);
        if (tokens.length > 0) {
            await this.notificationService.sendNotifications({
                userId,
                tokens,
                notification: {
                    title: "login session",
                    body: "new login",
                },
            });
        }
        let { accesstoken, refereshtoken } = await (0, token_service_1.gnerateToken)(existUser);
        return { message: "user login succssfully", accesstoken, refereshtoken };
    }
    async sighUp(data, file) {
        let { name, email, password, phone, age } = data;
        let exeistUser = await this.authRopository.findOne({ filter: { email, includeDeleted: true } });
        if (exeistUser?.isDeleted) {
            throw new error_exeption_1.ConflictException("account id deleted,please restore it or contact support");
        }
        if (exeistUser) {
            throw new error_exeption_1.ConflictException("email allready exiest");
        }
        let hashPassword = await (0, incerption_service_1.genrateHash)({ plainText: password });
        if (!hashPassword) {
            throw new error_exeption_1.BadRequestException("password not hashed");
        }
        let otp = Math.round(Math.random() * 1000000);
        let key;
        if (file) {
            key = await cloude_service_1.s3Service.createPreSignedUrl({ originalname: file.originalname });
        }
        let addedUser = await this.authRopository.create({ name, email, password: hashPassword, phone, age, avatar: key });
        await radis_service_1.redisConnection.set(`${addedUser._id}:OTP`, String(otp), 180);
        let { accesstoken } = await (0, token_service_1.gnerateToken)(addedUser);
        let html = `<h1>welcom</h1>
       <a href="http://localhost:3000/auth/varfiy-account?token=${accesstoken}"> complete your varfication`;
        await (0, email_service_1.sendEmail)({ to: addedUser.email, subject: "sighUp", html: html });
        if (!addedUser) {
            throw new error_exeption_1.BadRequestException("somthing went wrong");
        }
        return addedUser;
    }
    async getUserById(id) {
        let getUser = await this.authRopository.findOne({ filter: { _id: id } });
        if (!getUser) {
            throw new error_exeption_1.BadRequestException("user not found");
        }
        return getUser;
    }
    async varfiyAccount(query) {
        let { token } = query;
        let decoded = jsonwebtoken_1.default.decode(token);
        if (!decoded || !decoded?.id) {
            throw new error_exeption_1.BadRequestException("invalid token");
        }
        let updatedUser = await this.authRopository.update({ filter: { _id: decoded.id }, update: { isVarified: true } });
        return updatedUser;
    }
    async gnreateAccessToken(body) {
        let { refereshtoken } = body;
        if (!body?.refereshtoken) {
            throw new error_exeption_1.BadRequestException("refresh token is required");
        }
        let { accesstoken } = (0, token_service_1.gnerateNewAccessToken)(refereshtoken);
        if (accesstoken) {
            return accesstoken;
        }
        else {
            throw new error_exeption_1.BadRequestException("invalid token");
        }
    }
    async logOut(token) {
        await radis_service_1.redisConnection.set(`blacklist:${token}`, "revoked", 24 * 60 * 60);
        return "logOut succssfully";
    }
    async forgetPssword(email) {
        let user = await this.authRopository.findOne({ filter: { email } });
        if (!user) {
            throw new error_exeption_1.BadRequestException("user not found");
        }
        let opt = Math.round(Math.random() * 1000000);
        await radis_service_1.redisConnection.set(`reset-otp:${email}`, String(opt), 600);
        await (0, email_service_1.sendEmail)({ to: user.email, subject: "reset password otp", html: `<h1>your OTP ${opt}</h1>` });
        return { message: "otp send your email" };
    }
    async resetPassword(data) {
        let { email, otp, newpassword } = data;
        let existUser = await this.authRopository.findOne({ filter: { email } });
        if (!existUser) {
            throw new error_exeption_1.BadRequestException("user not found");
        }
        const saveOtp = await radis_service_1.redisConnection.get(`reset-otp:${email}`);
        if (!saveOtp || saveOtp !== otp) {
            throw new error_exeption_1.BadRequestException("Invalid or expired OTP");
        }
        const hashPassword = await (0, incerption_service_1.genrateHash)({ plainText: newpassword });
        const updateUser = await this.authRopository.update({
            filter: { _id: existUser._id },
            update: { password: hashPassword },
            options: { new: true }
        });
        if (!updateUser) {
            throw new error_exeption_1.BadRequestException("Failed to update password");
        }
        await radis_service_1.redisConnection.del(`reset-otp:${email}`);
        return { message: "Password reset successfully" };
    }
    async verifyGoogleAccount(idToken) {
        const ticket = await client.verifyIdToken({
            idToken,
            audience: env_service_1.env.webClintId,
        });
        const payload = ticket.getPayload();
        console.log(payload);
        if (!payload || !payload.email) {
            throw new error_exeption_1.BadRequestException("invalid google token");
        }
        if (!payload.email_verified) {
            throw new error_exeption_1.BadRequestException("email is not verified");
        }
        return payload;
    }
    async sighUpandLoginWithGoogle(idToken) {
        const { name, email, picture, email_verified } = await this.verifyGoogleAccount(idToken);
        if (!email) {
            throw new error_exeption_1.BadRequestException("email not found");
        }
        let existUser = await this.authRopository.findOne({ filter: { email } });
        if (existUser) {
            if (existUser.provider == user_enum_1.providerEnum.System) {
                throw new error_exeption_1.BadRequestException("This email is already registered using standard login. Please log in with your password.");
            }
            const tokens = (0, token_service_1.gnerateToken)(existUser);
            return {
                message: "Login successfully",
                accesstoken: tokens.accesstoken,
                refereshtoken: tokens.refereshtoken,
            };
        }
        let newUser = await this.authRopository.create({
            name: String(name || email.split("@")[0]),
            email,
            avatar: picture || "",
            provider: user_enum_1.providerEnum.google,
            isVarified: Boolean(email_verified),
            role: user_enum_2.userEnum.User
        });
        if (!newUser) {
            throw new error_exeption_1.BadRequestException("user not created");
        }
        let token = (0, token_service_1.gnerateToken)(newUser);
        return { message: "Account created and logged in successfully", accesstoken: token, refereshtoken: token };
    }
}
exports.AuthApplication = AuthApplication;
let authService = new AuthApplication();
exports.default = authService;
const client = new google_auth_library_1.OAuth2Client(process.env.WEB_CLIENT_ID);
