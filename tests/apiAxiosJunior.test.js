import { test, expect } from "@playwright/test";
import { ChallengerService } from '../src/servises/challenger.service'
import { ChallengesService } from '../src/servises/challenges.service'
import { ApiTodosService } from '../src/servises/apiTodos.service'

let challenger = new ChallengerService();
let challenges = new ChallengesService();
let todos = new ApiTodosService();



test.describe('Api Chellenge Junior plan', () => {
    let token;

test.beforeAll('Получить токен ыполнив метод Post challenger', async ({}) => {
    let r = await challenger.post();
    token = r.headers['x-challenger'];
    expect(r.status).toBe(201);

});

test("Получить список заданий get /challenges @API", async ({ }) => {
    const headers = {
        "x-challenger": token,
      };
    let response = await challenges.get(headers);
      expect(response.status).toBe(200);
      expect(response.headers).toEqual(expect.objectContaining({ "x-challenger": token }));
      expect(response.data.challenges.length).toBe(59);
      console.log(token)
      
  });

  test('Выполнить get запрос для верного end point и поучения списка заданий', async ({}) => {
    const headers = {
        "x-challenger": token,
      };
    let response = await todos.get(headers);
      expect(response.status).toBe(200);
      console.log(token)
      

});

test('Выполнить get запрос до ошибочного end point ', async ({}) => {
   
    const headers = {
        "x-challenger": token,
      };
      let response = await todos.wrongGet(headers);
      expect(response.status).toBe(404);
      console.log(token)

});
test('Выполнить get запрос для получения задания по ID ', async ({}) => {
   
    const headers = {
        "x-challenger": token,
      };
      let response = await todos.toGetWhitID(headers);
      expect(response.status).toBe(200);
      console.log(token)
      

});
test('Выполнить get запрос для получения ошибки 404 ID ', async ({}) => {
   
    const headers = {
        "x-challenger": token,
      };
      let response = await todos.toGetWhitNonExsistingID(headers);
      expect(response.status).toBe(404);
      console.log(token)

});
test('Выполнить get запрос для получения выполненых заданий ', async ({}) => {
   
    const headers = {
        "x-challenger": token,
      };
      let response = await todos.toGetDoneTusks(headers);
      expect(response.status).toBe(200);
      console.log(token)
      console.log(response
    
      )
});
});