import type { Response } from "express"
export const sendResponse = (res: Response, statusCode: number, msg: String, data?: unknown) => {

    res.status(statusCode).json({
        message: msg,
        data: data ?? null
    })
}