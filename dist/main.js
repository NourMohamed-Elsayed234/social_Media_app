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
const notification_controller_1 = __importDefault(require("./modules/notifications/notification.controller"));
const handlinngError_1 = require("./common/utils/handlinngError");
const success_exeption_1 = require("./common/exeptions/success.exeption");
const express_rate_limit_1 = require("express-rate-limit");
const cors_1 = __importDefault(require("cors"));
const env_service_1 = require("./config/env.service");
const connection_1 = require("./database/connection");
const radis_service_1 = require("./common/services/radis.service");
const cloude_service_1 = require("./common/services/cloude.service");
const cloude_service_2 = require("./common/services/cloude.service");
const error_exeption_1 = require("./common/exeptions/error.exeption");
const schema_gql_1 = require("./modules/gql/schema.gql");
const express_2 = require("graphql-http/lib/use/express");
const middleware_auth_1 = require("./common/middleware/middleware.auth");
const socket_io_1 = require("socket.io");
const app = (0, express_1.default)();
const limit = (0, express_rate_limit_1.rateLimit)({
    windowMs: 10 * 60 * 1000,
    limit: 100,
    message: "to many requests",
});
app.use((0, cors_1.default)({
    origin: "*",
}));
app.use(express_1.default.json());
app.use("/auth", auth_controller_1.default);
app.use("/user", user_controller_1.default);
app.use("/post", post_controller_1.default);
app.use("/comment", comment_controller_1.default);
app.use("/notification", notification_controller_1.default);
(0, connection_1.dataBaseConnection)();
radis_service_1.redisConnection.connect();
app.get("/", (req, res) => {
    return (0, success_exeption_1.successResponse)({ res, data: "test" });
});
app.all("/graphql", middleware_auth_1.auth, (0, express_2.createHandler)({ schema: schema_gql_1.schema, context: (req) => ({ req }) }));
app.use(handlinngError_1.globalErrorHandling);
app.use("/uploads/*path", async (req, res) => {
    try {
        let { path } = req.params;
        let key = path.join("/");
        let { Body, ContentType } = await cloude_service_1.s3Service.getSAsset({ Key: key });
        (0, cloude_service_2.s3GetFile)(Body, res);
        res.setHeader("Content-Type", ContentType || "application/octet-stream");
        res.set("Cross-Origin-Resource-Policy", "cross-origin");
        return res;
    }
    catch (error) {
        throw new error_exeption_1.BadRequestException("s3 image not found");
    }
});
const HttpServer = app.listen(env_service_1.env.port, () => {
    console.log(`server is running on port ${env_service_1.env.port}`);
});
const io = new socket_io_1.Server(HttpServer, {
    cors: {
        origin: "*",
    },
});
const users = new Map();
const emitUsers = () => {
    io.emit("users", [...users].map(([id, name]) => ({ id, name })));
};
io.on("connection", (socket) => {
    console.log("a user connected");
    socket.on("join", (name) => {
        users.set(socket.id, name);
        emitUsers();
    });
    // socket.on("product", (data) => {
    //   let { name } = data;
    //   console.log(data);
    //   // io.emit("welcome", "from backend");
    //   socket.broadcast.emit("productAdded", "product added successfully");
    //   // socket.to("6eydRRMuG8TiIsQoAAAC").emit("productAdded","product added successfully")
    // });
    socket.on("sendMessage", ({ to, text, time }) => {
        io.to(to).emit("newMessage", { from: socket.id, sender: users.get(socket.id), text, time });
    });
    socket.on("typing", ({ to }) => {
        io.to(to).emit("typing", { from: socket.id, sender: users.get(socket.id) });
    });
    socket.on("stopTyping", ({ to }) => {
        io.to(to).emit("stopTyping", { from: socket.id });
    });
    socket.on("disconnect", () => {
        users.delete(socket.id);
        emitUsers();
    });
});
