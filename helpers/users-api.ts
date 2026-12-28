import { type APIRequestContext, expect } from '@playwright/test';

const apiUrl = process.env.API_URL ?? 'http://localhost:8091';

export async function createUser(request: APIRequestContext) {
  const uniqueId = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  const email = `devtest+${uniqueId}@example.com`;
  const password = 'Test#Exa#123';

  const response = await request.post(`${apiUrl}/users/register`, {
    data: {
      first_name: 'Test',
      last_name: 'User',
      email: email,
      password: password,
    },
  });

  expect(response.status(), 'User should be created').toBe(201);

  return { email, password };
}