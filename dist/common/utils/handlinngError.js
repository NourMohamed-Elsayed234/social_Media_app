"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandling = void 0;
const globalErrorHandling = (err, req, res, next) => {
    // let stack = env.mode == "dev" ? err.stack : null;
    // res.status(err.cause?.status || 500).json({ message: err.message,extra: err.cause?.extra || null, stack });
    const status = err.status || 500;
    const cause = err.cause;
    res.status(status).json({ message: err.message, cause: err.cause, stack: err.stack });
};
exports.globalErrorHandling = globalErrorHandling;
