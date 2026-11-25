"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApllicationExeption = void 0;
class ApllicationExeption extends Error {
    status;
    constructor(message, status, cause) {
        super(message, { cause });
        this.status = status;
    }
}
exports.ApllicationExeption = ApllicationExeption;
