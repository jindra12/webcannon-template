import { Collection, Db, MongoClient } from "mongodb";

/** Singleton Mongo connection for the Node runtime. Data lives in a local
 *  mongod on the same box (bind 127.0.0.1); no credentials leave it. */

export interface Draft {
    id: string;
    title: string;
    perex: string;
    hero: string;
    image: string;
    content: string;
    createdAt: number;
}

export interface Article {
    title: string;
    perex: string;
    hero: string;
    image: string;
    content: string;
    /** When the article went live; null while it only exists as drafts. */
    publishedAt: number | null;
    /** AI-authored candidates awaiting publish; swapped into the main fields
     *  by the publish action. No UI — CRUD via API/tools only. */
    drafts: Draft[];
    createdAt: number;
    updatedAt: number;
}

const DB_NAME = "janjindrasek";
let clientPromise: Promise<MongoClient> | null = null;

function getClient(): Promise<MongoClient> {
    if (!clientPromise) {
        const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
        clientPromise = new MongoClient(uri).connect();
    }
    return clientPromise;
}

export async function articlesCollection(): Promise<Collection<Article>> {
    const client = await getClient();
    const db: Db = client.db(DB_NAME);
    const col = db.collection<Article>("articles");
    // Full-text search across the searchable fields; unique-ish slug not needed,
    // Mongo _id is the public identifier.
    await col.createIndex({ title: "text", perex: "text", content: "text" });
    await col.createIndex({ createdAt: -1 });
    return col;
}
export interface Announcement {
    title: string;
    content: string;
    updatedAt: number;
}

export async function announcementCollection(): Promise<Collection<Announcement>> {
    const client = await getClient();
    return client.db(DB_NAME).collection<Announcement>("announcement");
}
