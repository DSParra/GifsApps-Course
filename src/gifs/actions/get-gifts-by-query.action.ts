import type { GiphyResponse } from "../../interface/giphy.response"
import type { Gif } from "../../interface/gifs.interface"
import { giphyApi } from "./giphy.api"

//Patron Mapper
export  const  getGiftsByQuery = async (query: string) : Promise<Gif[]> =>{
    const response = await giphyApi<GiphyResponse>(`/search`,{
        params:{
            q:query,
            limit:10,
        }
    })

    return response.data.data.map((gif) => ({
        id: gif.id,
        title: gif.title,
        url: gif.images.original.url,
        width: Number(gif.images.original.width),
        height: Number(gif.images.original.height),

    }))
    

}