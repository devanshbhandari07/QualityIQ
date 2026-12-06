import {test , expect} from '@playwright/test'
test ('Get post 1 returns a response', async({request})=>{

    const response  = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body).toHaveProperty('title');
    expect(body.userId).toBe(1);
    expect(body).toHaveProperty('body');

})