import { test, expect } from "@playwright/test";
import {ApiClient} from '../src/servises/apiClient';


let client;

test.describe("API challenge v3 @API", () => {

  test.beforeAll(async ({ }) => {
    client = await ApiClient.loginAs();
    console.log(config.customer);
    console.log(process.env.API_KEY);
    console.log(process.env.PDF);
  });

  test("Получить список заданий get /challenges @API", async ({ }) => {
    // todo доделать прокидывание авторизации
    let response = await client.challenger.post();
      expect(response.status).toBe(201);
      expect(response.headers).toEqual(expect.objectContaining({ "x-challenger": expect.any(String) }));
      expect(response.data.challenges.length).toBe(59);
  });
});