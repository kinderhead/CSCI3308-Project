import { requireAuth } from '#lib/server/auth.ts';
import type { PageServerLoad } from './$types';

export const load = (() => {
    requireAuth();
}) satisfies PageServerLoad;