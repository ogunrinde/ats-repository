export interface IJWt {
    sign(payload: object): string;
    verify(token: string): object | null;
}