import { query } from '$app/server';
import axios from 'axios';
import qs from 'qs';
import * as v from 'valibot';

export const fetchKrogerItems = query(v.string(), async (name) => {
    const base64Key = process.env.BASE64_KEY;
    if (!base64Key) {
        throw new Error('BASE64_KEY is missing from the server environment.');
    }

    const tokenResponse = await axios.post(
        'https://api.kroger.com/v1/connect/oauth2/token',
        qs.stringify({
            grant_type: 'client_credentials',
            scope: 'product.compact'
        }),
        {
            headers: {
                Authorization: `Basic ${base64Key}`,
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        }
    );

    const token = tokenResponse.data.access_token;

    const response = await axios.get('https://api.kroger.com/v1/products', {
        params: {
            'filter.term': name.trim(),
            'filter.limit': 3
        },
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
});