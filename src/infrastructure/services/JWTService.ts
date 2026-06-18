import jwt from "jsonwebtoken";

export class JwtService {
    private secret: string = process.env.JWT_SECRET || "default_secret_key";

    sign(payload: object): string {
        return jwt.sign(payload, this.secret, { expiresIn: "1d" });
    }

    verify(token: string): object | null {
        try {
            return jwt.verify(token, this.secret) as object;
        } catch (error) {
            return null;
        }
    }
}