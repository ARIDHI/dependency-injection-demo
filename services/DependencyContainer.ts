import UIAuthentication from '../pages/UIAuthentication.js';
import LoginService from './LoginService.js';

const authentication = new UIAuthentication();
const loginService = new LoginService(authentication);

export default {
    loginService
};