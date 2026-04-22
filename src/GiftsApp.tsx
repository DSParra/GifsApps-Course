import { CustomHeader } from "./components/CustomHeader";
import { GiftList } from "./components/GiftList";
import { PreviousSearches } from "./components/PreviousSearches";
import { Search } from "./components/Search";

import { useGifs } from "./gifs/useGifs";

export const GiftsApp = () => {
  const { previousSearches, gifs, handleSearch, handleTermClicked } = useGifs();

  return (
    <div>
      <CustomHeader
        title="Buscador de gifs"
        description="busca y comparte el gift"
      />

      {/* Search */}
      <Search placeholder="busca tus gifs" onQuery={handleSearch} />

      <PreviousSearches
        title="Busquedas previas"
        previousSearches={previousSearches}
        onLableClick={handleTermClicked}
      />

      <GiftList gifs={gifs} />
    </div>
  );
}
