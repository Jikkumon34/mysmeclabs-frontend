export interface UserPayload {
    id: string;
    username: string;
    role: "STUDENT" | "STAFF" | "ADMIN";
    origIat?: number;
}
