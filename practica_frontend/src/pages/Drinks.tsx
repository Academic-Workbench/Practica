import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Drinks() {
  const [drinks, setDrinks] = useState<
    { id: number; name: string; description: string; isAlcoholic: number }[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://localhost:7161/api/drink")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        const normalizedData = Array.isArray(data) ? data : [data];
        setDrinks(normalizedData);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  const handleDelete = (id: number) => {
    fetch(`https://localhost:7161/api/drink/${id}`, {
      method: "DELETE",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to delete drink");
        }
        setDrinks(drinks.filter((drink) => drink.id !== id));
      })
      .catch((error) => {
        setError(error.message);
      });
  };

  if (loading) return <p>Loading....</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <button
        onClick={() => {
          navigate("/drinks/new");
        }}
        className="text-white bg-purple-700 hover:bg-purple-800 focus:outline-none focus:ring-4 focus:ring-purple-300 font-medium rounded-full text-sm px-5 py-2.5 text-center mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
      >
        Add new drink
      </button>
      <h1 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        Drinks
      </h1>
      <ul>
        {drinks.map((drink) => (
          <li
            key={drink.id}
            className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 mb-4"
          >
            <p className="text-4xl font-semibold text-gray-900 dark:text-white mb-5">
              {drink.name}
            </p>
            <p className="text-lg font-medium text-gray-900 dark:text-white mb-5">
              {drink.description}
            </p>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-5">
              {drink.isAlcoholic === 1 ? "Acoholic" : "Non-Alcoholic"}
            </p>
            <button
              onClick={() => handleDelete(drink.id)}
              type="button"
              className="text-white bg-red-700 hover:bg-red-800 focus:outline-none focus:ring-4 focus:ring-red-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900"
            >
              Delete
            </button>
            <button
              onClick={() => navigate(`/drinks/${drink.id}`)}
              className="text-white bg-yellow-400 hover:bg-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 dark:focus:ring-yellow-900"
            >
              Edit
            </button>
          </li>
        ))}
      </ul>
      {drinks.length === 0 && <p>No drinks available.</p>}
      <button
        onClick={() => navigate("/")}
        className="text-white bg-purple-700 hover:bg-purple-800 focus:outline-none focus:ring-4 focus:ring-purple-300 font-medium rounded-full text-sm px-5 py-2.5 text-center mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
      >
        Go to Home
      </button>
    </div>
  );
}
export default Drinks;
