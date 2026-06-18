import { validate } from "@shared/validators/zod.js";
import type { NextFunction, Request, Response } from "express";
import { ZodError, type ZodType } from "zod";

export const validateRequest = (schema: ZodType) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            const validatedData = validate(schema, req.body);
            req.body = validatedData; // Replace the original body with the validated data
            next();
        } catch (error: unknown) {
            if( error instanceof ZodError) {
                return res.status(400).json({ 
                    errors: error.issues.map((issue) => ({
                        path: issue.path,
                        message: issue.message,
                    })),
                 });
            }

            return res.status(500).json({
                message: "Internal server error",
            });
            
        }
    }
} 