import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

function SingleModule() {
  document.title = "Single Module";
  const { code } = useParams();

  const [loading, setLoading] = useState(true);
  const [module, setModule] = useState(null);

  const getCohortName = (name) => {
    return name.split("cohort/")[1]?.replace("/", "") || name;
  };

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/api/module/" + code);
      const data = await response.json();
      setModule(data);
      setLoading(false);
    };


    fetchData();
  }, [code]);

  if (loading) {
    return (
      <div className="p-6 max-w-3xl mx-auto bg-white dark:bg-gray-900 shadow-md rounded-lg">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-2/3"></div>
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white dark:bg-gray-900 shadow-lg rounded-lg">
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">
        {module?.name} <span className="text-xl text-gray-600 dark:text-gray-400">({module?.code})</span>
      </h1>

      <div className="mb-6">
        <Link
          to={"students"}
          className="inline-block px-4 py-2 bg-green-600 text-white font-medium rounded-lg shadow hover:bg-green-700 transition"
        >
          View all Students
        </Link>
      </div>

      <div className="space-y-6">
        {module?.delivered_to?.map((cohort) => (
          <div
            key={cohort}
            className="p-6 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md bg-gray-50 dark:bg-gray-800"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Cohort: {getCohortName(cohort)}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SingleModule;
