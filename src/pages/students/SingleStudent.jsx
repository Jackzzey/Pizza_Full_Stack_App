import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import SingleStudentCard from "../../components/StudentCard/SingleStudentCard";
import LoadingStudentCard from "../../components/StudentCard/LoadingStudentCard";
import { Link } from "react-router-dom";
import GradeCard from "../../components/GradeCard/GradeCard";

function SingleStudent() {
  document.title = "Single Student"
  const { student_id } = useParams()
  const [loading, setloading] = useState(true);
  const [student, setStudent] = useState();
  const [grades, setGrade] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/api/student/" + student_id);
      const data = await response.json();

    
      const gradeResponse = await fetch("/api/grade/?student=" + student_id)
      const gradeData = await gradeResponse.json()

      setStudent(data)
      setGrade(gradeData);
      setloading(false)



    }


    fetchData()
  }, [student_id]);

  function getmodule(module){
    return module.split("module/")[1].replace("/", "")
  }

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white dark:bg-gray-900 shadow-md rounded-lg">
      {loading ? (
        // Skeleton loader while fetching data
        <div className="space-y-4">
          {[...Array(6)].map((_, i) => (
            <LoadingStudentCard key={i} />
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {/* Student Information */}
          <SingleStudentCard student={student} />
  
          {/* Grades Section */}
          <div className="p-5 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md bg-white dark:bg-gray-900">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Student Grades
            </h2>

            {grades.length > 0 ? (
              <div className="space-y-4">
                {grades.map((grade, key) => (
                  <div
                    key={key}
                    className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 shadow"
                  >
                    {/* Grade Card */}
                    <GradeCard grade={grade} />

                    {/* View Module Button */}
                    <div className="mt-3 text-right">
                      <Link
                        to={"/module/" + getmodule(grade.module)}
                        className="inline-block px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md shadow-md hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-300 transition duration-150"
                      >
                        View Module
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No grades available.</p>
            )}
          </div>

        </div>
      )}
    </div>
  );

}

export default SingleStudent;