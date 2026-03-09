import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import LoadingStudentCard from "../../components/StudentCard/LoadingStudentCard"
import AllStudentCard from "../../components/StudentCard/AllStudentCard";
import { Link } from "react-router-dom";

function SingleCohort(){
  document.title = "Signal Cohort";
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState([]);
  const new_url = "http://localhost:8000/api/cohort/" + id + "/";

  useEffect(()=>{
    document.title = "Single cohort";
    const fetchData = async () => {

      const studentresponse = await fetch("/api/student/");
      const studentdata = await studentresponse.json();
      const cohortStudents = studentdata.filter(student => student.cohort === new_url);
      
      
      setStudents(cohortStudents)
      setLoading(false);
    }
    fetchData()
  }, [id])
  return (
    <div className="p-6 max-w-4xl mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-lg">
      {/* Cohort Name */}
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
        Cohort: {id}
      </h1>

      {/* Modules Section */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Modules:
        </h2>
        <div className="grid grid-cols-2 gap-2">
          <Link
            to={"/modules/by-cohort?delivered_to=" + id}
            className="inline-block mt-3 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg shadow hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-300"
          >
            View all modules in this cohort
          </Link>
        </div>
      </div>

      {/* Students Section */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(6)].map((_, i) => (
            <LoadingStudentCard key={i} />
          ))}
        </div>
      ) : (
        <div>
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
            Students:
          </h2>
          <div className="space-y-4">
            {students.map((student, i) => (
              <AllStudentCard key={i} student={student} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default SingleCohort;



