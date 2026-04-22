import { useRef, useState } from "react";
import type { Gif } from "../interface/gifs.interface";
import { getGiftsByQuery } from "./actions/get-gifts-by-query.action";


// fura del componente no se vuelve a renderiar la variable y pierde la informacion contenida
//   const gifsCache: Record<string, Gif[]> = {};



export const useGifs = () => {
  const [previousSearches, setPreviousSearches] = useState<string[]>([]);
  const [gifs, setGifs] = useState<Gif[]>([]);

  const gifsCache = useRef<Record<string,Gif[]>>({})

  

  const handleSearch = async (query = "") => {
    var cleanedQuery = query.trim().toLowerCase();
    console.log("cleaned query", cleanedQuery, cleanedQuery.length);
    if (cleanedQuery.length === 0) return;

    if (previousSearches.includes(cleanedQuery)) return;

    setPreviousSearches([cleanedQuery, ...previousSearches.splice(0, 7)]);

    const gifs = await getGiftsByQuery(query);
    setGifs(gifs);

    gifsCache.current[query] = gifs

    // if (!previousSearches.find((prevSearched) => { prevSearched === cleanedQuery } )){
    //   console.log("making search " + query);

    //   const tempPreviousSearches = previousSearches.slice();

    //   const previousSize = tempPreviousSearches.unshift(cleanedQuery);
    //   if (previousSize > 8) {
    //     tempPreviousSearches.pop();
    //   }
    //   console.log("tempPrevious", previousSearches);
    //   setPreviousSearches(tempPreviousSearches);
    // }
  };

  const handleTermClicked = async(term: string) => {

    if(gifsCache.current[term]){
        setGifs(gifsCache.current[term]);
        return;
    }
    
    const gifs = await getGiftsByQuery(term);
    setGifs(gifs);
  };


  return {
    previousSearches,
    gifs,


    handleTermClicked,
    handleSearch
  }
};
