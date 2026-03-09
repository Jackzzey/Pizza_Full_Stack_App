import { useState, useEffect } from "react";
import CohortCard from "../../components/CohortCard/CohortCard";
import LoadingCohortCard from "../../components/CohortCard/LoadingCohortCard";


function AllCohorts(){
  const [loading, setLoading] = useState(true);
  const [cohorts, setCohorts] = useState([]);

  useEffect(()=>{
    document.title = "All Cohorts"
    const fetchData = async()=>{
      const response = await fetch('/api/cohort');
      const data = await response.json();

      setCohorts(data);
      setLoading(false);
    }
    fetchData()
  },[])

  const handleDelete = async(id) =>{
    try {
      const response = await fetch("/api/cohort/" + id, {
        method: "DELETE"
      })

      setCohorts((prev) => prev.filter((cohort) => cohort.id !== id))

    } catch (err){
      setError("Error")
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col space-y-4 p-4 min-h-screen bg-gray-100 dark:bg-gray-900">
        {[...Array(6)].map((_, i) => (
          <LoadingCohortCard key={i}/>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4 p-4 min-h-screen bg-white dark:bg-gray-800">
      {cohorts.map((cohort, i) => (
        <CohortCard cohort={cohort} key={i} onDelete={handleDelete}/>
      ))}
    </div>
  );

  
}

export default AllCohorts;