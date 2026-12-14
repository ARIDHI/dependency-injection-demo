import Authentication from '../interfaces/Authentication.js';

export default class LoginService {

    constructor(private authentication: Authentication) {}

    async executeLogin(username: string, password: string): Promise<void> {
        await this.authentication.login(username, password);
    }
}