import { StatusCodes } from "http-status-codes";

export class ApiError extends Error {
    statusCode: number;

    constructor(statusCode: number, message: string){
        super(message);
        this.statusCode = statusCode
    }


}


export class NotFoundError extends ApiError {
    constructor(path: string){
        super(StatusCodes.NOT_FOUND, `The requestd path ${path} was not found`)
    }
}


export class BadRequest extends ApiError {
    constructor(message: string){
        super(StatusCodes.BAD_REQUEST, message)
    }
}