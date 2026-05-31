import { randomUUID } from "node:crypto"

export class DatabaseMemory {
    #videos = new Map()

    list(sesarch) {     
        return Array.from(this.#videos.entries()).map((videoArray) => {
            const id = videoArray[0]
            const data = videoArray[1]

            return { id, ...data, }
        })
        .filter(video => {
            if (sesarch) {
               return video.title.includes(sesarch)
            }

            return true
            
        })
    }

    create(video) {

        const videoId = randomUUID()

        this.#videos.set(videoId, video)
    }
    update(videoId, video) {
        this.#videos.set(videoId, video)
    }   
    delete(videoId) {
        this.#videos.delete(videoId)
    }   

 }


    
    