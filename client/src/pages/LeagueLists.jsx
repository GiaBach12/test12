// client/src/pages/LeagueList.jsx
import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

const LeagueList = () => {
  const [leagues, setLeagues] = useState([]);

  useEffect(() => {
    api
      .get("/leagues")
      .then((res) => setLeagues(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Các giải đấu đang diễn ra</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {leagues.map((league) => (
          <div
            key={league.id}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-2">{league.name}</h2>
            <p className="text-gray-600 mb-2">{league.sport_type}</p>
            <p className="text-sm text-gray-500">
              Bắt đầu: {new Date(league.start_date).toLocaleDateString("vi-VN")}
            </p>
            <div className="mt-4">
              <span
                className={`px-2 py-1 text-xs rounded ${league.status === "ongoing" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}
              >
                {league.status}
              </span>
            </div>
            <Link
              to={`/leagues/${league.id}`}
              className="mt-4 inline-block text-blue-600 hover:underline"
            >
              Xem chi tiết →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeagueList;
