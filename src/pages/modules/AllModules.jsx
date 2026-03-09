import { useState, useEffect } from "react";
import ModuleCard from "../../components/ModuleCard/ModuleCard";
import LoadingModuleCard from "../../components/ModuleCard/LoadingModuleCard";


function AllModules(){
  const [loading, setLoading] = useState(true)
  const [modules, setModules] = useState([])
  
  useEffect(()=>{
    const fetchData = async()=>{
      const response = await fetch("/api/module/")
      const data = await response.json()

      setModules(data)
      setLoading(false)
    }
    fetchData()
  },[])

  const handleDelete = async(code) =>{
    try {
      const response = await fetch("/api/module/" + code, {
        method: "DELETE"
      })

      setModules((prev) => prev.filter((module) => module.code !== code))

    } catch (err){
      setError("Error")
    }
  }

  if (!loading){
    return (
      <div className="space-y-4 p-4 min-h-screen bg-white dark:bg-gray-800">
        {modules.map((module, i) => (
          <ModuleCard module={module} key={i} onDelete={handleDelete}/>
        ))}
      </div>
    );
  } else {
    return (
      <div className="flex flex-col space-y-4 p-4 min-h-screen bg-gray-100 dark:bg-gray-900">
        {[...Array(6)].map((_, i) => (
          <LoadingModuleCard key={i}/>
        ))}
      </div>
    );
  }
}

export default AllModules;