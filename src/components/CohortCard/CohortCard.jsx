import { Link } from "react-router-dom";

function CohortCard({ cohort, onDelete}) {
  // Safely extract degree name
  const getDegreeName = () => {
    if (!cohort.degree) return "N/A";
    try {
      return cohort.degree.split("degree/")[1]?.replace("/", "") || cohort.degree;
    } catch {
      return cohort.degree;
    }
  };

  return (
    <div className="p-4 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md bg-gray-50 dark:bg-gray-700">
      <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
        {cohort.name}
      </h2>
      <div className="text-gray-500 dark:text-gray-400">Year: {cohort.year}</div>
      <div className="text-gray-500 dark:text-gray-400">Degree: {getDegreeName()}</div>
      
      <Link
        to={"/cohort/" + cohort.id}
        className="inline-block mt-3 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg shadow hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-300"
      >
        View Cohort
      </Link>
      <button
        onClick={() => onDelete(cohort.id)}
        className="px-4 py-2 ml-4 text-sm font-medium text-white bg-red-600 rounded-lg shadow hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 dark:focus:ring-red-300 transition"
      >
        Remove
      </button>
    </div>
  );
}

export default CohortCard;