
export class ApllicationExeption extends Error{
    constructor(message:string, public status:number,cause:unknown){
       super(message,{cause})
       this.name = this.constructor.name
    }
}
export class BadRequestException extends ApllicationExeption{
    constructor(message="Bad request",cause?:unknown){
        super(message,400,cause)
    }
}
export class NotFoundException extends ApllicationExeption{
    constructor(message="Not found error",cause?:unknown){
        super(message,404,cause)
    }
}
export class ConflictException extends ApllicationExeption{
    constructor(message="conflict error",cause?:unknown){
        super(message,409,cause)
    }
}
export class UnauthorizedException extends ApllicationExeption{
    constructor(message="UnAuthorized error",cause?:unknown){
        super(message,401,cause)
    }
}
export class ForbiddenException extends ApllicationExeption{
    constructor(message="Forbidden error",cause?:unknown){
        super(message,403,cause)
    }
}



