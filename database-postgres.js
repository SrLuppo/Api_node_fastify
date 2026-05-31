import { randomUUID } from "node:crypto"
import { sql } from "./db.js"

export class DatabasePostgres {
    async list(search) {
        if (search) {
            return await sql`SELECT * FROM videos WHERE title ILIKE ${'%' + search + '%'}`
        }

        return await sql`SELECT * FROM videos`
    }

    async create(video) {
        const videoId = randomUUID()
        const [created] = await sql`
            INSERT INTO videos (id, title, description, duration)
            VALUES (${videoId}, ${video.title}, ${video.description}, ${video.duration})
            RETURNING id, title, description, duration
        `
        return created
    }

    async update(videoId, video) {
        await sql`
            UPDATE videos
            SET title = ${video.title}, description = ${video.description}, duration = ${video.duration}
            WHERE id = ${videoId}
        `
    }

    async delete(videoId) {
        await sql`DELETE FROM videos WHERE id = ${videoId}`
    }
}


    
    