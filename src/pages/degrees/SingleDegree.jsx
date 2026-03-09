import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import CohortCard from "../../components/CohortCard/CohortCard";
import LoadingCohortCard from "../../components/CohortCard/LoadingCohortCard";

function SingleDegree() {
  document.title = "Single Degree"
  const { shortcode } = useParams();
  const [loading, setLoading] = useState(true)
  const [degree, setDegree] = useState()
  const [cohorts, setCohorts] = useState([])
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/api/degree/" + shortcode)
      const data = await response.json();
      const cohortResponse = await fetch("/api/cohort/?degree=" + shortcode)
      const cohortData = await cohortResponse.json();
      
      setDegree(data)
      setCohorts(cohortData)
      setLoading(false)


    }
    fetchData()
  }, [shortcode])

  if (loading)
    return (
      <div className="p-6 max-w-3xl mx-auto bg-white dark:bg-gray-900 shadow-md rounded-lg">
        <div className="animate-pulse space-y-6">
          {/* Degree Name */}
          <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-2/3"></div>
          
          {/* Cohort List */}
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <LoadingCohortCard key={i}/>
            ))}
          </div>
        </div>
      </div>
    );

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white dark:bg-gray-900 shadow-md rounded-lg">
      {/* Degree Name */}
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 ">
        {degree.full_name} ({degree.shortcode})
      </h1>
      <h1 className="text-xl text-gray-900 dark:text-gray-300 mb-4 ">
        Cohorts:
      </h1>
      {/* Cohort List */}
      <div className="space-y-4">
        {cohorts.map((cohort, i) => (
          <CohortCard key={i} cohort={cohort}/>
        ))}
      </div>
    </div>
  );
}

export default SingleDegree;
