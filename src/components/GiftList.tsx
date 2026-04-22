import type { Gif } from '../interface/gifs.interface'

interface Props {
    gifs: Gif[]
}

export const GiftList = ({gifs} : Props) => {
  return (
    <div className="gifs-container">
        {gifs.map((gif) => (
          <div key={gif.id} className="gif-card">
            <img src={gif.url} alt={gif.title} />
            <h3>{gif.title}</h3>
            <p>
              {gif.width}x{gif.height} (1.5 mb)
            </p>
          </div>
        ))}
      </div>
  )
}
