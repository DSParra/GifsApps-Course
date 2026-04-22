import React, { useEffect, useState } from "react";

interface Props {
  onQuery:(query : string) => void
  placeholder?: string
}
export const Search = ({placeholder = "buscar", onQuery }: Props) => {

  const [query, setQuery] = useState("")


  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onQuery(query)
    },700)

    // ejecuta cuando el componente se desmonta y 
    // cada ves que se vuelve a ejecutar el use efect
    return () => {
      // console.log("funcion de limpieza");
      clearTimeout(timeoutId)
      
    }
  }, [query, onQuery]);
  

  const handleKeyDown = (event : React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  }

  

  const handleSearch = () => {
    onQuery(query);
    setQuery("");
  }
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder={placeholder}
        name=""
        id=""
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleSearch} >Buscar</button>
    </div>
  );
}
