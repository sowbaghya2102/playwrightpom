import{ test, expect} from '@playwright/test'
import {LoginPage} from '../pages/loginpages'

test('Login Functionality', async ({page})=>{
        const loginpage = new LoginPage(page)
        loginpage.goto('https://www.saucedemo.com/')
        loginpage.login('standard_user', 'secret_sauce')
        await expect(page).toHaveURL(/inventory/)
})