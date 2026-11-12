import type { Actions, PageServerLoad } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import {updateInfo} from '#lib/db.js';

export const load = (async ({cookies}) => {
    return {};
}) satisfies PageServerLoad;

export const actions = {
    default: async({request, cookies}) => {
        const token = cookies.get("session_token");
        //Redirect to login if not logged in
        if(!token){
            redirect(303, '/login');
        }
        const data = await request.formData();
        const password = data.get('password');
        const email = data.get('email');
        const name = data.get('name');
        if (typeof password !== 'string' || typeof email!=='string' || typeof name!=='string'){
            return fail(400, {
                error: "Incorrect Form Data"
            });
        }
        const trimEmail = email.trim();
        const trimName = name.trim();
        if(!trimEmail || !trimName || !password){
        var query = "UPDATE users SET";
        if(!trimEmail){
            query = query+" email = "+trimEmail;
        }
        if(!trimName){
            query = query+" name = "+trimName;
        }
        if(!password){
            query = query+" password = "+password;
        }
        query = query+" WHERE email = $1;"
        try{
            await updateInfo(token, query);
        }catch(error){
            
        }
        }else{
            return;
        }

    }
} satisfies Actions