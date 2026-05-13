// client/src/components/Bracket.jsx
const Bracket = ({ rounds }) => {
  return (
    <div className="flex space-x-8 overflow-x-auto p-4">
      {rounds.map((round, roundIndex) => (
        <div
          key={roundIndex}
          className="flex flex-col justify-center space-y-4"
        >
          <h3 className="text-lg font-bold text-center mb-2">
            {roundIndex === rounds.length - 1
              ? "Chung kết"
              : roundIndex === rounds.length - 2
                ? "Bán kết"
                : `Vòng ${roundIndex + 1}`}
          </h3>
          {round.map((match, matchIndex) => (
            <div
              key={matchIndex}
              className="bg-white border rounded-lg p-3 w-48"
            >
              <div
                className={`p-2 mb-1 rounded ${match.winner === match.home_team ? "bg-green-100" : ""}`}
              >
                {match.home_team}
              </div>
              <div
                className={`p-2 rounded ${match.winner === match.away_team ? "bg-green-100" : ""}`}
              >
                {match.away_team}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Bracket;
