import type { ListItem } from "#lib/list.ts";
import { db } from "#lib/server/db.js";
import { command, query } from "$app/server";
import { error } from "@sveltejs/kit";
import * as v from 'valibot';
import { ownsList, serverGetList } from "./server/list";
import { getLists } from "../routes/home/lists.remote";

export const liveList = query.live(v.string(), async function* (id) {
    await ownsList(id);
    while (true) {
        try {
            yield await serverGetList(id);
        } catch {
            return;
        }
        await new Promise((f) => setTimeout(f, 1000));
    }
});

export const getList = query(v.string(), async function (id) {
    await ownsList(id);
    return serverGetList(id);
});

const itemSchema = v.object({
    id: v.pipe(
        v.string(),
        v.nonEmpty()
    ),
    name: v.pipe(
        v.string(),
        v.nonEmpty()
    ),
    kroger: v.optional(v.string())
});

export const addItem = command(itemSchema, async function ({ id, name, kroger }) {
    await ownsList(id);
    await db.query("UPDATE lists SET items = array_append(items, $2) WHERE list_id = $1;", [id, JSON.stringify({
        id: crypto.randomUUID(),
        name,
        kroger_id: kroger
    } satisfies ListItem)]);
    await liveList(id).reconnect();
});

export const updateItem = command(v.object({
    list_id: v.pipe(
        v.string(),
        v.nonEmpty()
    ),
    id: v.pipe(
        v.string(),
        v.nonEmpty()
    ),
    name: v.pipe(
        v.string(),
        v.nonEmpty()
    ),
    kroger: v.optional(v.string())
}), async function ({ list_id, id, name, kroger }) {
    await ownsList(list_id);
    const items = (await serverGetList(list_id)).items;

    for (const i of items) {
        if (i.id === id) {
            i.name = name;
            if (kroger) i.kroger_id = kroger;

            await db.query("UPDATE lists SET items = $2 WHERE list_id = $1;", [list_id, items]);
            await liveList(list_id).reconnect();
            return;
        }
    }

    error(404, "Item not found");
});

export const removeItem = command(v.object({
    list_id: v.pipe(
        v.string(),
        v.nonEmpty()
    ),
    id: v.pipe(
        v.string(),
        v.nonEmpty()
    )
}), async function ({ list_id, id }) {
    await ownsList(list_id);

    // Should be transaction but idc
    let items = (await serverGetList(list_id)).items;
    items = items.filter(i => i.id !== id);
    await db.query("UPDATE lists SET items = $2 WHERE list_id = $1;", [list_id, items]);
    await liveList(list_id).reconnect();
});

export const reorderItems = command(v.object({
    id: v.pipe(
        v.string(),
        v.nonEmpty()
    ),
    items: v.array(v.object({
        id: v.pipe(
            v.string(),
            v.nonEmpty()
        )
    }))
}), async function ({ items, id }) {
    await ownsList(id);
    // Probably should do a transaction but idc
    let oldItems = (await serverGetList(id)).items;
    let newItems: ListItem[] = [];

    // Copy into new array just in case editable data is different on the server
    for (const i of items) {
        for (let j = 0; j < oldItems.length; j++) {
            if (oldItems[j].id === i.id) {
                newItems.push(oldItems[j]);
                oldItems.splice(j, 1);
                break;
            }
        }
    }

    await db.query("UPDATE lists SET items = $2 WHERE list_id = $1;", [id, newItems]);
});

export const renameList = command(v.object({
    id: v.pipe(
        v.string(),
        v.nonEmpty()
    ),
    name: v.pipe(
        v.string(),
        v.nonEmpty()
    )
}), async function ({ name, id }) {
    await ownsList(id);
    await db.query("UPDATE lists SET name = $2 WHERE list_id = $1;", [id, name]);

    getLists().refresh();
});

export const deleteList = command(v.pipe(
    v.string(),
    v.nonEmpty()
), async (id) => {
    await ownsList(id);

    await db.tx(async (tx) => {
        await tx.none("DELETE FROM users_to_lists WHERE list_id = $1;", [id]);
        await tx.none("DELETE FROM lists WHERE list_id = $1;", [id]);
    });

    getLists().refresh();
});
