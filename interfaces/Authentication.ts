export default interface Authentication {
    login(username: string, password: string): Promise<void>;
}