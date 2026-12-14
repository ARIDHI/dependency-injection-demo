import { $, expect } from '@wdio/globals';
import DependencyContainer from '../services/DependencyContainer.js';
import { users } from '../test-data/users.js';

describe('Dependency Injection - Authentication', () => {

    it('should login successfully', async () => {

        await DependencyContainer.loginService.executeLogin(
            users.standard.username,
            users.standard.password
        );

        await expect($('.title')).toHaveText('Products');

    });

});