import { z } from "zod";

export const registerUserDTO = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["CANDIDATE", "RECRUITER"], {message: "Role must be either CANDIDATE or RECRUITER"})
});

export type RegisterUserDTO = z.infer<typeof registerUserDTO>;