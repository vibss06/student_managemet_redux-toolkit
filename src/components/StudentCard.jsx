import { useDispatch } from "react-redux";
import { deleteStudent } from "../features/student/studentSlice";

const StudentCard = ({ student, setEditStudent  }) => {

  const dispatch = useDispatch();  //deletion also changes the redux store

  const handleEdit = () => {
  setEditStudent(student);
}; 

  const handleDelete = () => {
    dispatch(deleteStudent(student.id));
  };
  return (
    <div className="border rounded-lg p-4 shadow flex items-center justify-between">
      <div>
        <h2 className="text-xl text-white font-semibold">
         {student.name}
        </h2>
        <h4 className="text-gray-300">
          Email : {student.email}
        </h4>
        <h4 className="text-gray-300">
          Course : {student.course}
        </h4>
      </div>
      <div className="flex gap-3">
        <button
  onClick={handleEdit}
  className="bg-yellow-500 text-white px-4 py-2 rounded cursor-pointer"
>
  Edit
</button>
        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer">
          Delete
        </button>
      </div>
    </div>
  );
};

export default StudentCard;