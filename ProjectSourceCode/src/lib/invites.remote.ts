
import { command } from "$app/server";
import { error } from "@sveltejs/kit";
import { randomBytes, createHash } from "node:crypto";
import * as v from "valibot";

import { db } from "#lib/server/db.js";
import { ownsList } from "#lib/server/list.js";

export const generateInvite = command(
    v.string(),
    async (id) => {

        // Validate the list ID
        const listId = Number(id);

        if (
            !/^[1-9]\d*$/.test(id) ||
            !Number.isSafeInteger(listId) ||
            listId > 2147483647
        ) {
            error(400, "Invalid list ID");
        }

        // Only an existing member can invite others
        await ownsList(id);

        // Link expires in 7 days
        const expires =
            Math.floor(Date.now() / 1000) + 604800;

        // Generate a cryptographically random token
        const random = randomBytes(32).toString("hex");
        const token = `${expires}.${random}`;

        // Store the hash, not the original token
        const tokenHash = createHash("sha256")
            .update(token)
            .digest("hex");

        await db.none(`
            UPDATE lists
            SET invites = array_append(
                COALESCE(invites, ARRAY[]::TEXT[]),
                $1
            )
            WHERE list_id = $2;
        `, [tokenHash, listId]);

        // Return the token for building the URL
        return token;
    }
);
