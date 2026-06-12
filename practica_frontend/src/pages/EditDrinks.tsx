import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function EditDrink() {
  const { id } = useParams<{ id: string }>();
  const [from, setForm] = useState({
    name: "",
    description: "",
    isAlcoholic: 0,
  });
  useEffect(() => {
    fetch(`https://localhost:7161/api/drink/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setForm({
          name: data.name,
          description: data.description,
          isAlcoholic: data.isAlcoholic,
        });
      });
  }, [id]);

  const handleSave = () => {
    fetch(`https://localhost:7161/api/drink/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(from),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to save drink");
        }
        window.history.back();
      })
      .catch((error) => {
        console.error("Error saving drink:", error);
      });
  };

  return (
    <div className="w-full max-w-2xl bg-white border border-gray-200 rounded-lg shadow-sm p-6 dark:bg-purple-500 dark:border-gray-700">
      <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white md-5">
        Edit drink
      </h2>
      <div>
        <label className="block mb-2 text-md font-medium text-white-900 dark:text-white">
          Drink Name
        </label>
        <input
          className="bg-gray-50 border border-gray-300 text-white-900 text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 mb-4"
          name="name"
          value={from.name}
          onChange={(e) => setForm({ ...from, name: e.target.value })}
        />
      </div>

      <div>
        <label className="block mb-2 text-md font-medium text-white-900 dark:text-white">
          Description
        </label>
        <input
          className="bg-gray-50 border border-gray-300 text-white-900 text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 mb-4"
          name="description"
          value={from.description}
          onChange={(e) => setForm({ ...from, description: e.target.value })}
        />
      </div>

      <div>
        <label className="block mb-2 text-md font-medium text-white-900 dark:text-white">
          Is Alcoholic (1 for Yes, 0 for No)
        </label>
        <input
          className="bg-gray-50 border border-gray-300 text-white-900 text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 mb-4"
          name="isAlcoholic"
          type="number"
          value={from.isAlcoholic}
          onChange={(e) =>
            setForm({ ...from, isAlcoholic: parseInt(e.target.value) })
          }
        />
      </div>
      <button
        className="text-white bg-green-700 hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
        onClick={handleSave}
      >
        Save
      </button>
      <button
        className="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-full text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700"
        onClick={() => window.history.back()}
      >
        Back
      </button>
    </div>
  );
}
export default EditDrink;
