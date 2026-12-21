/* eslint-disable import/no-default-export */
import type { NextApiRequest, NextApiResponse } from "next";

import { articlesCollection } from "../../../lib/mongo";

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

function authorized(request: NextApiRequest): boolean {
    const token = process.env.ARTICLES_API_TOKEN;
    if (!token) return false;
    return request.headers["x-api-token"] === token;
}

function validate(body: Record<string, unknown>): string | null {
    for (const field of ["title", "perex", "hero", "image", "content"]) {
        if (typeof body[field] !== "string" || !(body[field] as string).trim()) {
            return `Field '${field}' must be a non-empty string.`;
        }
    }
    return null;
}

const handler = async (request: NextApiRequest, response: NextApiResponse) => {
    const col = await articlesCollection();
    if (request.method === "GET") {
        const q = typeof request.query.q === "string" ? request.query.q.trim() : "";
        const page = Math.max(1, parseInt(String(request.query.page ?? "1"), 10) || 1);
        const rawLimit = parseInt(String(request.query.limit ?? String(DEFAULT_LIMIT)), 10) || DEFAULT_LIMIT;
        const limit = Math.min(MAX_LIMIT, Math.max(1, rawLimit));
        const fromParam = typeof request.query.from === "string" ? Date.parse(request.query.from) : NaN;
        const toParam = typeof request.query.to === "string" ? Date.parse(request.query.to) : NaN;
        const publishedFilter: Record<string, number> = {};
        if (!Number.isNaN(fromParam)) publishedFilter.$gte = fromParam;
        if (!Number.isNaN(toParam)) publishedFilter.$lte = toParam;
        const filter: Record<string, unknown> = q ? { $text: { $search: q } } : {};
        if (Object.keys(publishedFilter).length > 0) filter.publishedAt = publishedFilter;
        const [items, total] = await Promise.all([
            col.find(filter, { projection: { content: 0 } })
                .sort(q ? { score: { $meta: "textScore" } } : { createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit)
                .toArray(),
            col.countDocuments(filter),
        ]);
        response.setHeader("Cache-Control", "public, max-age=60");
        response.status(200).json({ items, total, page, pages: Math.ceil(total / limit) });
        return;
    }
    if (!authorized(request)) {
        response.status(401).json({ error: "Missing or bad x-api-token." });
        return;
    }
    if (request.method === "POST") {
        const body = (request.body ?? {}) as Record<string, unknown>;
        const problem = validate(body);
        if (problem) {
            response.status(400).json({ error: problem });
            return;
        }
        const now = Date.now();
        const doc = {
            title: body.title, perex: body.perex, hero: body.hero,
            image: body.image, content: body.content,
            publishedAt: typeof body.publishedAt === "number" ? body.publishedAt : now,
            drafts: [], createdAt: now, updatedAt: now,
        };
        const result = await col.insertOne(doc as never);
        response.status(201).json({ id: result.insertedId.toHexString() });
        return;
    }
    response.setHeader("Allow", "GET, POST");
    response.status(405).json({ error: "Use GET to list, POST to create." });
};

export default handler;