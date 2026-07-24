import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/ApiError";
import { StatusCodes } from "http-status-codes";


export class ErrorHandler {
    static handle = (
        err: ApiError,
        req: Request,
        res: any,
        next: NextFunction
    ) => {
        const statusCode = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR
        console.log(statusCode)
        return res.status(statusCode).send({
            success: false,
            message:err.message,
        })
    }
}