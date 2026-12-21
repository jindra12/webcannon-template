/* eslint-disable import/no-default-export */
import { randomUUID } from "crypto";

import { ObjectId } from "bson";
import type { NextApiRequest, NextApiResponse } from "next";

import { articlesCollection, Draft } from "../../../lib/mongo";

function authorized(request: NextApiRequest): boolean {
    const token = process.env.ARTICLES_API_TOKEN;
    if (!token) return false;
    return request.headers["x-api-token"] === token;
}

const FIELDS = ["title", "perex", "hero", "image", "content"] as const;

/** Draft lifecycle for AI tooling (no UI by design). Body:
 *  { articleId, action: 'add' | 'replace' | 'remove' | 'publish', draft? , draftId? }
 *  - add:     append a full-field draft {title,perex,hero,image,content}
 *  - replace: overwrite an existing draft by draftId with the given fields
 *  - remove:  delete a draft by draftId
 *  - publish: copy draft (or main fields when draftId omitted) into the
 *             article, stamp publishedAt, drop the draft from the array. */
const handler = async (request: NextApiRequest, response: NextApiResponse) => {
    if (!authorized(request)) {
        response.status(401).json({ error: "Missing or bad x-api-token." });
        return;
    }
    if (request.method !== "POST") {
        response.setHeader("Allow", "POST");
        response.status(405).json({ error: "Use POST." });
        return;
    }
    const body = (request.body ?? {}) as Record<string, unknown>;
    const articleId = String(body.articleId ?? "");
    const action = String(body.action ?? "");
    let oid: ObjectId;
    try {
        oid = new ObjectId(articleId);
    } catch {
        response.status(400).json({ error: "articleId must be an object id." });
        return;
    }
    const col = await articlesCollection();
    const article = await col.findOne({ _id: oid });
    if (!article) {
        response.status(404).json({ error: "No such article." });
        return;
    }
    const drafts: Draft[] = Array.isArray(article.drafts) ? [...article.drafts] : [];
    const now = Date.now();

    if (action === "add") {
        const draft = (body.draft ?? {}) as Record<string, string>;
        for (const field of FIELDS) {
            if (typeof draft[field] !== "string" || !(draft[field] as string).trim()) {
                response.status(400).json({ error: `Draft field '${field}' required.` });
                return;
            }
        }
        const id = randomUUID();
        drafts.push({ id, ...Object.fromEntries(FIELDS.map((f) => [f, draft[f]])), createdAt: now } as Draft);
        await col.updateOne({ _id: oid }, { $set: { drafts, updatedAt: now } });
        response.status(201).json({ draftId: id });
        return;
    }

    const draftId = typeof body.draftId === "string" ? body.draftId : "";
    const index = drafts.findIndex((d) => d.id === draftId);

    if (action === "replace") {
        if (index < 0) {
            response.status(404).json({ error: "No such draft." });
            return;
        }
        const patch = (body.draft ?? {}) as Record<string, string>;
        for (const field of FIELDS) {
            if (typeof patch[field] === "string" && (patch[field] as string).trim()) {
                drafts[index] = { ...drafts[index], [field]: patch[field] };
            }
        }
        await col.updateOne({ _id: oid }, { $set: { drafts, updatedAt: now } });
        response.status(200).json({ replaced: true });
        return;
    }

    if (action === "remove") {
        if (index < 0) {
            response.status(404).json({ error: "No such draft." });
            return;
        }
        drafts.splice(index, 1);
        await col.updateOne({ _id: oid }, { $set: { drafts, updatedAt: now } });
        response.status(200).json({ removed: true });
        return;
    }

    if (action === "publish") {
        type DraftPatch = Partial<Pick<Draft, "title" | "perex" | "hero" | "image" | "content">>;
    let source: DraftPatch = {};
        if (draftId) {
            if (index < 0) {
                response.status(404).json({ error: "No such draft." });
                return;
            }
            source = drafts[index];
            drafts.splice(index, 1);
        }
        const merged: Record<string, unknown> = { updatedAt: now, publishedAt: now, drafts };
        for (const field of FIELDS) {
            const value = source[field] ?? (article as unknown as Record<string, string>)[field];
            if (typeof value === "string" && value.trim()) merged[field] = value;
        }
        await col.updateOne({ _id: oid }, { $set: merged });
        response.status(200).json({ published: true, publishedAt: now });
        return;
    }

    response.status(400).json({ error: "Unknown action." });
};

export default handler;