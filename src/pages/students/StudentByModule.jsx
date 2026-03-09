import { useState,useEffect } from "react";
import { useParams } from "react-router-dom";
import AllStudentCard from "../../components/StudentCard/AllStudentCard";

function StudentByModule() {
  const [students, setStudents] = useState([]);
  const { code } = useParams();

  const getCohortName = (name) => {
    return name.split("cohort/")[1]?.replace("/", "") || name;
  };


  useEffect(() => {
    const fetchStudents = async () => {
      try {
      const response = await fetch("/api/module/" + code);
      const data = await response.json();

      const studentsList = [];
      await Promise.all(
        data.delivered_to.map(async (cohort) => {
        try {
          const response = await fetch("/api/student/?cohort=" + getCohortName(cohort));
          const students = await response.json();
          studentsList.push(...students);
        } catch (error) {
          console.error("Error fetching students for cohort:", cohort, error);
        }
        })
      );

      setStudents(studentsList);
      } catch (error) {
      console.error("Error fetching students:", error);
      }
    };

    fetchStudents();
  }, [code]);

  return (
    <div className="space-y-4 p-4 min-h-screen bg-white dark:bg-gray-800">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 ">
        All Students for {code}
      </h1>
      
      {students.map((student,i) => (
        <AllStudentCard student={student}/>
      ))}
    </div>
  )
}

export default StudentByModule;