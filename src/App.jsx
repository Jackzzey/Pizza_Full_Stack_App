import { useState } from 'react'
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import Home from './pages/Home';
import Layout from './pages/Layout';
import AllDegrees from './pages/degrees/AllDegrees';
import SingleDegree from './pages/degrees/SingleDegree';
import AllCohorts from './pages/cohorts/AllCohorts';
import SingleCohort from './pages/cohorts/SingleCohort';
import SingleStudent from './pages/students/SingleStudent';
import AllModules from './pages/modules/AllModules';
import SingleModule from './pages/modules/SingleModule';
import StudentGrades from './pages/grades/StudentGrades';
import CreateDegree from './pages/degrees/CreateDegree';
import ModuleByCohort from './pages/modules/ModuleByCohort';
import StudentByModule from './pages/students/StudentByModule';
import CreateCohort from './pages/cohorts/CreateCohort';
import CreateModule from './pages/modules/CreateModule';
import CreateStudent from './pages/students/CreateStudent';
import SetStudentGrade from './pages/students/SetStudentGrade';


function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/degrees/all" element={<AllDegrees />} />
        <Route path="/degrees/:shortcode" element={<SingleDegree />}/>
        <Route path="/degree/create" element={<CreateDegree />} />
        <Route path="/cohort/:id/" element={<SingleCohort />}/>
        <Route path="/cohorts/all" element={<AllCohorts />}/>
        <Route path="/cohort/create" element={<CreateCohort />} />
        <Route path="/student/:student_id/" element={<SingleStudent />}/>
        <Route path='/module/:code/students' element={<StudentByModule />} />
        <Route path="/modules/all" element={<AllModules />}/>
        <Route path="/module/:code/" element={<SingleModule />} />
        <Route path="/modules/by-cohort" element={<ModuleByCohort />} />
        <Route path='/module/create' element={<CreateModule />} />
        <Route path='/grade/:id/' element={<StudentGrades />} />
        <Route path='/student/create' element={<CreateStudent />} />
        <Route path='/student/set-grade' element={<SetStudentGrade />} />
      </Route>
    </Routes>
   
    </BrowserRouter>
  )
}

export default App
