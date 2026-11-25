"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForbiddenException = exports.UnauthorizedException = exports.ConflictException = exports.NotFoundException = exports.BadRequestException = exports.ApllicationExeption = void 0;
class ApllicationExeption extends Error {
    status;
    constructor(message, status, cause) {
        super(message, { cause });
        this.status = status;
        this.name = this.constructor.name;
    }
}
exports.ApllicationExeption = ApllicationExeption;
class BadRequestException extends ApllicationExeption {
    constructor(message = "Bad request", cause) {
        super(message, 400, cause);
    }
}
exports.BadRequestException = BadRequestException;
class NotFoundException extends ApllicationExeption {
    constructor(message = "Not found error", cause) {
        super(message, 404, cause);
    }
}
exports.NotFoundException = NotFoundException;
class ConflictException extends ApllicationExeption {
    constructor(message = "conflict error", cause) {
        super(message, 409, cause);
    }
}
exports.ConflictException = ConflictException;
class UnauthorizedException extends ApllicationExeption {
    constructor(message = "UnAuthorized error", cause) {
        super(message, 401, cause);
    }
}
exports.UnauthorizedException = UnauthorizedException;
class ForbiddenException extends ApllicationExeption {
    constructor(message = "Forbidden error", cause) {
        super(message, 403, cause);
    }
}
exports.ForbiddenException = ForbiddenException;
