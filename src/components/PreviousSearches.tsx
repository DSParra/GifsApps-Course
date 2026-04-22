
interface Props{
    title: string,
    previousSearches?: string []
    onLableClick: (term: string) => void;
}

export const PreviousSearches = ({title,previousSearches,onLableClick}: Props) => {
  return (
    <div className="previous-searches">
      <h2>{title}</h2>
      {previousSearches && (
        <ul className="previous-searches-list">
            {previousSearches.map(searched => (
                <li key={searched} onClick={() => {onLableClick(searched)}}>{searched}</li>
            ))}

        </ul>
      )}
      
    </div>
  );
}
