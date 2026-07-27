import { useState } from "react";
import Hero from "./components/Hero";
import StatsCard from "./components/StatsCard";
import SearchBar from "./components/SearchBar";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import Footer from "./components/Footer";
import { useSelector } from "react-redux";



import bgVideo from "./assets/bg-video.mp4";

const App = () => {

  const students = useSelector((state) => state.student.students);
  const [editStudent, setEditStudent] = useState(null);

  return (
    <div className="relative min-h-screen">
     <video autoPlay loop muted playsInline className="fixed inset-0 w-full h-full object-cover -z-20"
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      <div className="fixed inset-0 bg-black/50 -z-10"></div>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Hero />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 mb-10">
          <StatsCard
  title="Students"
  value={students.length}
  subtitle="Total Students"
/>
         <StatsCard
  title="Courses"
  value={[...new Set(students.map((student) => student.course))].length}
  subtitle="Registered Courses"
/>
         <StatsCard
  title="Editing"
  value={editStudent ? "Yes" : "No"}
  subtitle="Current Status"
/>
      </div>

        <div className="my-10">
          <SearchBar />
        </div>
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <StudentForm
            editStudent={editStudent}
            setEditStudent={setEditStudent}
          />
          <StudentList
            setEditStudent={setEditStudent}
          />
        </div>

        <Footer />
      </div>
    </div>);};

export default App;