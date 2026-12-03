import { error, redirect } from '@sveltejs/kit';
import { getList } from '#lib/list.remote.ts';
import type { PageServerLoad } from './$types';
import axios from 'axios';
import qs from 'qs';

export const load: PageServerLoad = async ({ url, cookies }) => {
    const code = url.searchParams.get('code');
    const authError = url.searchParams.get('error');

    // First visit: /export?id=786899712
    if (code === null && authError === null) {
        const listID = url.searchParams.get('id')?.trim();
        const clientID = process.env.CLIENT_ID;

        if (!listID) error(400, 'Missing list ID');
        if (!clientID) error(500, 'Missing Kroger client ID');

        const state = crypto.randomUUID();
        const cookieOptions = {
            path: '/export',
            httpOnly: true,
            sameSite: 'lax' as const,
            maxAge: 600
        };

        cookies.set('kroger_list_id', listID, cookieOptions);
        cookies.set('kroger_state', state, cookieOptions);

        const params = new URLSearchParams({
            client_id: clientID,
            response_type: 'code',
            scope: 'product.compact cart.basic:write profile.compact',
            redirect_uri: 'https://https://csci3308-project-sxae.onrender.com/export',
            state
        });

redirect(303, `https://api.kroger.com/v1/connect/oauth2/authorize?${params}`, {
    external: true
});
    }

    // Return visit: /export?code=...&state=...
    const savedState = cookies.get('kroger_state');
    if (!savedState || url.searchParams.get('state') !== savedState) {
        error(400, 'Invalid or expired Kroger sign-in');
    }

    const listID = cookies.get('kroger_list_id');
    cookies.delete('kroger_state', { path: '/export' });
    cookies.delete('kroger_list_id', { path: '/export' });

    if (authError !== null || !code) error(400, 'Kroger sign-in was not completed');
    if (!listID) error(400, 'Missing list ID after Kroger sign-in');

    const { items } = await getList(listID);
    const upcList: string[] = [];
    const noKrogerID: string[] = [];

    for (const item of items) {
        let search = item.name.toString().trim().replaceAll("%", "");
        if (item.kroger_id) {
            upcList.push(item.kroger_id);
        } else {
            if(!(!search||search.length<3||search.length>127||search.split(" ").length>8||search.includes('%'))){
                noKrogerID.push(item.name);
            }
        }
    }

        const tokenResponse = await axios.post(
        'https://api.kroger.com/v1/connect/oauth2/token',
        qs.stringify({
            grant_type: 'authorization_code',
            code: code,
            redirect_uri: 'http://https://csci3308-project-sxae.onrender.com/export'
        }),
        {
            headers: {
                Authorization: `Basic ${process.env.BASE64_KEY}`,
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        }
    );

    const accessToken = tokenResponse.data.access_token;

    cookies.set('kroger_cart_token', accessToken, { path: '/export' });

    return { noKrogerID, upcList, code, accessToken };
};

import type { Actions } from './$types';

export const actions: Actions = {
    addToCart: async ({ request, cookies }) => {
        const form = await request.formData();
        const items = form.getAll('upc').map(upc => ({ upc, quantity: 1 }));

        await axios.put(
            'https://api.kroger.com/v1/cart/add',
            { items },
            { headers: { Authorization: `Bearer ${cookies.get('kroger_cart_token')}` } }
        );
    }
};