
import { db } from "#lib/server/db.js";
import { createHash } from "node:crypto";
import { error, redirect } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";

// Validate the token and calculate its hash
function getTokenHash(token: string) {
    const match =
        /^(\d{10})\.([0-9a-f]{64})$/.exec(token);

    if (!match) {
        error(404, "Invalid invitation");
    }

    const expires = Number(match[1]) * 1000;

    if (Date.now() >= expires) {
        error(410, "Invitation expired");
    }

    return createHash("sha256")
        .update(token)
        .digest("hex");
}

// Opening the link does not consume it
export const load = (async ({
    params,
    locals,
    setHeaders
}) => {

    setHeaders({
        "cache-control": "no-store",
        "referrer-policy": "no-referrer"
    });

    const tokenHash = getTokenHash(params.token);

    const list = await db.oneOrNone(`
        SELECT list_id, name
        FROM lists
        WHERE $1 = ANY(
            COALESCE(invites, ARRAY[]::TEXT[])
        );
    `, [tokenHash]);

    if (!list) {
        error(404, "Invitation not found or already used");
    }

    let alreadyMember = false;

    if (locals.user) {
        const membership = await db.oneOrNone(`
            SELECT 1
            FROM users_to_lists
            WHERE email = $1
              AND list_id = $2;
        `, [locals.user.email, list.list_id]);

        alreadyMember = Boolean(membership);
    }

    return {
        listId: String(list.list_id),
        listName: list.name,
        loggedIn: Boolean(locals.user),
        alreadyMember,
        loginUrl:
            `/login?next=${encodeURIComponent(
                `/join/${params.token}`
            )}`
    };

}) satisfies PageServerLoad;

// Accept the invitation
export const actions = {
    default: async ({ params, locals }) => {

        // Logged-out users cannot consume invites
        if (!locals.user) {
            redirect(
                303,
                `/login?next=${encodeURIComponent(
                    `/join/${params.token}`
                )}`
            );
        }

        const email = locals.user.email;
        const tokenHash = getTokenHash(params.token);

        const result = await db.tx(async (tx) => {

            // Lock the list during acceptance
            const list = await tx.oneOrNone(`
                SELECT list_id
                FROM lists
                WHERE $1 = ANY(
                    COALESCE(invites, ARRAY[]::TEXT[])
                )
                FOR UPDATE;
            `, [tokenHash]);

            if (!list) {
                return null;
            }

            // Attempt to add the user
            const inserted = await tx.oneOrNone(`
                INSERT INTO users_to_lists (
                    email,
                    list_id
                )
                VALUES ($1, $2)
                ON CONFLICT (email, list_id)
                DO NOTHING
                RETURNING list_id;
            `, [email, list.list_id]);

            // Only use up the link if someone new joined
            if (inserted) {
                await tx.none(`
                    UPDATE lists
                    SET invites = array_remove(
                        invites,
                        $1
                    )
                    WHERE list_id = $2;
                `, [tokenHash, list.list_id]);
            }

            return String(list.list_id);
        });

        if (!result) {
            error(404, "Invitation invalid or already used");
        }

        // User can now access this shared list
        redirect(303, `/home?id=${result}`);
    }
} satisfies Actions;
