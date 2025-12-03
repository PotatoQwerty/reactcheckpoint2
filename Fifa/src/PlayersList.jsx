import PlayerCard from "./PlayerCard";
import players from "./players";

const PlayersList = () => {
  return (
    <div className="players-grid">
      {players.map((player, index) => (
        <PlayerCard key={index} {...player} />
      ))}
    </div>
  );
};

export default PlayersList;
