import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import GradeCard from "../../components/GradeCard/GradeCard";


function StudentGrades(){
  const [loading, setLoading] = useState(true);
  const [grades, setGrade] = useState(null);
  const { id } = useParams()
  useEffect(()=>{
    const fetchData = async()=>{
      const gradeResponse = await fetch("/api/grade/?student=" + id)
      const gradeData = await gradeResponse.json()

      setGrade(gradeData);
      setLoading(false)
    }
    fetchData()
  },[id])
  if (!loading){
    return (
      <div className="p-6 max-w-3xl mx-auto bg-white dark:bg-gray-900 shadow-md rounded-lg">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 ">
          Student id: {id}
        </h1>
        <div className="space-y-4 p-4 min-h-screen bg-white dark:bg-gray-800">
          {grades.map((grade, i) => (
            <div key={i}  className="">
              <GradeCard grade={grade} key={i}/>
            </div>
          ))}

        </div>
      </div>
      
    )
  } else {
    return (
      <h1>Loading</h1>
    )
  }
}

export default StudentGrades;