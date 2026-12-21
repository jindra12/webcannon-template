/* eslint-disable import/no-default-export */
import { ObjectId } from "bson";
import type { NextApiRequest, NextApiResponse } from "next";

import { articlesCollection } from "../../../lib/mongo";

function authorized(request: NextApiRequest): boolean {
    const token = process.env.ARTICLES_API_TOKEN;
    if (!token) return false;
    return request.headers["x-api-token"] === token;
}

const handler = async (request: NextApiRequest, response: NextApiResponse) => {
    const col = await articlesCollection();
    const raw = request.query.id;
    const id = typeof raw === "string" ? raw : Array.isArray(raw) ? raw[0] : "";
    let oid: ObjectId;
    try {
        oid = new ObjectId(id);
    } catch {
        response.status(400).json({ error: "Not an object id." });
        return;
    }
    if (request.method === "GET") {
        const doc = await col.findOne({ _id: oid });
        if (!doc) {
            response.status(404).json({ error: "No such article." });
            return;
        }
        response.setHeader("Cache-Control", "public, max-age=60");
        response.status(200).json(doc);
        return;
    }
    if (!authorized(request)) {
        response.status(401).json({ error: "Missing or bad x-api-token." });
        return;
    }
    if (request.method === "PUT") {
        const body = (request.body ?? {}) as Record<string, unknown>;
        const update: Record<string, unknown> = { updatedAt: Date.now() };
        for (const field of ["title", "perex", "hero", "image", "content"]) {
            if (typeof body[field] === "string" && (body[field] as string).trim()) {
                update[field] = body[field];
            }
        }
        const result = await col.updateOne({ _id: oid }, { $set: update });
        if (!result.matchedCount) {
            response.status(404).json({ error: "No such article." });
            return;
        }
        response.status(200).json({ updated: result.modifiedCount });
        return;
    }
    if (request.method === "DELETE") {
        const result = await col.deleteOne({ _id: oid });
        response.status(200).json({ deleted: result.deletedCount });
        return;
    }
    response.setHeader("Allow", "GET, PUT, DELETE");
    response.status(405).json({ error: "Use GET, PUT or DELETE." });
};

export default handler;