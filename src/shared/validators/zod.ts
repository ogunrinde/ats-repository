import { ZodType } from "zod"; 

export const validate = <T>(schema: ZodType<T>, data: unknown) => {
    const result = schema.parse(data);
    return result;
}