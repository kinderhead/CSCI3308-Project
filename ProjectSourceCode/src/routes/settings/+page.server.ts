import type { Actions, PageServerLoad } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import {updateInfo} from '#lib/server/db.js';
import { createHash, randomBytes } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { validateRegistration } from '#lib/validateRegistration.js';

export const load = (async ({cookies}) => {
    return {};
}) satisfies PageServerLoad;

export const actions = {
    default: async({request, cookies}) => {
        const token = cookies.get("session_token");
        if(!token){
            redirect(303, '/login');
        }
        const tokenHash = createHash('sha256').update(token).digest('hex');
        //Redirect to login if not logged in
        const data = await request.formData();
        const password = data.get('password');
        const confPass = data.get('confirmPass');
        const name = data.get('name');
        if (typeof password !== 'string'|| typeof name!=='string'){
            return fail(400, {
                error: "Incorrect Form Data"
            });
        }
        let hashPass = null;
        if(password){
            if (!validateRegistration({ password })) {
                return fail(400, { error: 'Password must be at least 8 characters.'});
            }
            if (Buffer.byteLength(password) > 72) {
                return fail(400, { error: 'Password is too long (72 bytes max).'});
            }
            if(password!=confPass){
                return fail(400, {
                    error: "Password and Confirmation Password Need to Match"
                });
            }
            hashPass = await bcrypt.hash(password,12);
        }
        const trimName = name.trim();

        if(trimName || (password && confPass)){
        try{
            await updateInfo(tokenHash, trimName || null, hashPass);
        }catch(error){
            return fail(500, {error: "Database Error"});
        }
        }
    }
} satisfies Actions
