import { useState,useEffect} from "react";
import LoadingDegreeCard from "../../components/DegreeCard/LoadingDegreeCard";
import DegreeCard from "../../components/DegreeCard/DegreeCard";


function AllDegrees(){
  const [loading, setLoading] = useState(true);
  const [degrees, setDegrees] = useState([]);

  useEffect(()=>{
    document.title = "All Degrees"
    const fetchData = async()=>{
      const response = await fetch('/api/degree')
      const data = await response.json()
      setDegrees(data)
      setLoading(false)
    }
    fetchData()
  },[])

  const handleDelete = async(shortcode) =>{
    try {
      const response = await fetch("/api/degree/" + shortcode, {
        method: "DELETE"
      })

      setDegrees((prev) => prev.filter((degree) => degree.shortcode !== shortcode))

    } catch (err){
      setError("Error")
    }
  }

  if (loading) {
    return (
      <div className="space-y-4 p-4 min-h-screen bg-white dark:bg-gray-800">
        {[...Array(6)].map((_, i) => (
          <LoadingDegreeCard key={i}/>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4 p-4 min-h-screen bg-white dark:bg-gray-800">
      {degrees.map((degree, i) => (
        <DegreeCard degree={degree} key={i} onDelete={handleDelete}/>
      ))}
    </div>
  );
}


export default AllDegrees;