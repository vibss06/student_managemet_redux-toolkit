import { useSelector } from "react-redux";
import StudentCard from "./StudentCard";

const StudentList = ({ setEditStudent }) => {

  const students = useSelector((state) => state.student.students);

  return (
    <div className="flex rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 shadow-xl mt-0.5 flex-col gap-4">
      <h2 className="text-2xl text-white font-bold">
        Student List
      </h2>
      {
        students.length > 0 ? (
          students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              setEditStudent={setEditStudent}
            />
          ))
        ) : (
          <p className="text-gray-500">
            No Students Added Yet
          </p>
        )
      }
    </div>
  );
};

export default StudentList;

