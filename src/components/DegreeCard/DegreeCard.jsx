import { Link } from "react-router-dom";

function DegreeCard({ degree, onDelete }) {
  
  return (
    <div
      className="p-4 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md bg-gray-50 dark:bg-gray-700"
    >
      <div className="font-bold text-lg text-gray-900 dark:text-gray-100">
        {degree.full_name}
      </div>
      <div className="text-gray-500 dark:text-gray-400">
        {degree.shortcode}
      </div>
      <Link
        to={"/degrees/" + degree.shortcode}
        className="inline-block mt-3 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg shadow hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-300"
      >
        View Degree
      </Link>

      <button
        onClick={() => onDelete(degree.shortcode)}
        className="px-4 py-2 ml-4 text-sm font-medium text-white bg-red-600 rounded-lg shadow hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 dark:focus:ring-red-300 transition"
      >
        Remove
      </button>

    </div>
  );
}

export default DegreeCard;