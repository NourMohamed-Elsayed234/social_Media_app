"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_controller_1 = __importDefault(require("./modules/auth/auth.controller"));
const user_controller_1 = __importDefault(require("./modules/user/user.controller"));
const post_controller_1 = __importDefault(require("./modules/post/post.controller"));
const comment_controller_1 = __importDefault(require("./modules/comment/comment.controller"));
const handlinngError_1 = require("./common/utils/handlinngError");
const success_exeption_1 = require("./common/exeptions/success.exeption");
const express_rate_limit_1 = require("express-rate-limit");
const cors_1 = __importDefault(require("cors"));
const env_service_1 = require("./config/env.service");
const connection_1 = require("./database/connection");
const radis_service_1 = require("./common/services/radis.service");
const app = (0, express_1.default)();
const limit = (0, express_rate_limit_1.rateLimit)({
    windowMs: 10 * 60 * 1000,
    limit: 100,
    message: "to many requests"
});
app.use((0, cors_1.default)({
    origin: "*"
}));
app.use(express_1.default.json());
app.use("/auth", auth_controller_1.default);
app.use("/user", user_controller_1.default);
app.use("/post", post_controller_1.default);
app.use("/comment", comment_controller_1.default);
(0, connection_1.dataBaseConnection)();
radis_service_1.redisConnection.connect();
app.get("/", (req, res) => {
    return (0, success_exeption_1.successResponse)({ res, data: "test" });
    res.json("server is running");
});
app.use(handlinngError_1.globalErrorHandling);
app.listen(env_service_1.env.port, () => {
    console.log(`server is running on port ${env_service_1.env.port}`);
});
