
import { useEffect, useState} from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import ModuleCard from "../../components/ModuleCard/ModuleCard";


function ModuleByCohort(){
  const [searchParams] = useSearchParams()
  const cohort = searchParams.get("delivered_to");
  const navigate = useNavigate();
  const [modules, setModules] = useState([]);

  useEffect(()=>{
    if (!cohort) {navigate("/modules/all"); return}
    const fetchdata = async() =>{
      
      const response  = await fetch("/api/module/?delivered_to=" + cohort)
      const data = await response.json()

      setModules(data);
    }
    fetchdata()
  }, [])
  return (
    <div className="space-y-4 p-4 min-h-screen bg-white dark:bg-gray-800">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
        Modules
      </h1>
      {modules.map((module,i) => (
        <ModuleCard module={module} key={i} />
      ))}
    </div>
  )
}

export default ModuleByCohort;