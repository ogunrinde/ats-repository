export class User {
    constructor(
        public readonly id: number | null,
        public readonly email: string,
        public readonly password: string,
        public readonly role: "RECRUITER" | "CANDIDATE"
    ) {}
}