/* eslint-disable import/no-default-export */
import type { NextApiRequest, NextApiResponse } from "next";

import { announcementCollection } from "../../../lib/mongo";

const ANNOUNCEMENT_ID = "current";

function authorized(request: NextApiRequest): boolean {
    const token = process.env.ARTICLES_API_TOKEN;
    if (!token) return false;
    return request.headers["x-api-token"] === token;
}

const handler = async (request: NextApiRequest, response: NextApiResponse) => {
    const col = await announcementCollection();
    if (request.method === "GET") {
        const doc = await col.findOne({ _id: ANNOUNCEMENT_ID as never });
        response.setHeader("Cache-Control", "public, max-age=60");
        response.status(200).json(doc ?? null);
        return;
    }
    if (!authorized(request)) {
        response.status(401).json({ error: "Missing or bad x-api-token." });
        return;
    }
    if (request.method === "PUT" || request.method === "POST") {
        const body = (request.body ?? {}) as Record<string, unknown>;
        if (typeof body.title !== "string" || typeof body.content !== "string") {
            response.status(400).json({ error: "title and content must be strings." });
            return;
        }
        await col.updateOne(
            { _id: ANNOUNCEMENT_ID as never },
            { $set: { title: body.title, content: body.content, updatedAt: Date.now() } },
            { upsert: true },
        );
        response.status(200).json({ ok: true });
        return;
    }
    response.setHeader("Allow", "GET, PUT");
    response.status(405).json({ error: "Use GET or PUT." });
};

export default handler;
