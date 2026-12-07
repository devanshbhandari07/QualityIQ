import {test , expect} from '@playwright/test'
test ('TC-API-POSTS-001: GET exisitng post returns the post', {tag:['@smoke','@regression','@api']},async({request})=>{

    const response  = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body).toHaveProperty('title');
    expect(body.userId).toBe(1);
    expect(body).toHaveProperty('body');

})