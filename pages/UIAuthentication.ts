import { $, browser } from '@wdio/globals';
import Authentication from '../interfaces/Authentication.js';

export default class UIAuthentication implements Authentication {

    async login(username: string, password: string): Promise<void> {
        await browser.url('https://www.saucedemo.com');

        await $('#user-name').setValue(username);
        await $('#password').setValue(password);
        await $('#login-button').click();
    }
}