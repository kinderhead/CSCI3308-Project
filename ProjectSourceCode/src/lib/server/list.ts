import type { ListItem } from "#lib/list.ts";
import { error } from "@sveltejs/kit";
import { requireAuth } from "./auth";
import { db } from "./db";

export async function serverGetList(id: string) {
    let items: ListItem[] = [];
    let raw = await db.one("SELECT items, name FROM lists WHERE list_id = $1 LIMIT 1;", [id]);
    for (const i of raw.items) {
        items.push(JSON.parse(i));
    }

    return {
        items,
        name: raw.name,
        list_id: id
    };
}

export async function ownsList(id: string) {
    const user = requireAuth();
    const lists = await db.query("SELECT lists.list_id FROM users_to_lists INNER JOIN lists ON lists.list_id = users_to_lists.list_id WHERE users_to_lists.email = $1 AND lists.list_id = $2;", [user.email, id]) as { list_id: number }[];
    if (!lists.length) error(403, "List forbidden");
}
