import { test, expect } from '@playwright/test';
import { UserBuilder } from '../src/helpers/builders/user.bulder';
import { App, MainPage } from '../src/pages/index'


const url = 'https://realworld.qa.guru/#/';

function convertHexToRgb (hex) {
    hex = hex.replace(/^#/, '')
    const red = parseInt(hex.substring(0, 2), 16);
    const green = parseInt(hex.substring(2, 4), 16);
    const blue = parseInt(hex.substring(4, 6), 16);


    return {
        red: red,
        blue: blue,
        green: green,
    };
}

async function checkColor(el, cssProps, rgbColors) {
    await expect(el).toHaveCSS(cssProps, `rgb(${rgbColors.red}, ${rgbColors.green}, ${rgbColors.blue})`)
}


test.describe('SCC', () => {
    test.only('Проверить цвет кнопки', async ({ page }) => {

         let hexColor = '#5cb85c'
         const mainPage = new MainPage(page);

         await mainPage.open(url);
         const logo = await mainPage.logo;
         let rgbColors = convertHexToRgb(hexColor);
         await checkColor(logo, 'color', rgbColors)
    });
});