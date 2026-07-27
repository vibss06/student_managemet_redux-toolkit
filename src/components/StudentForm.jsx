import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import {addStudent,updateStudent,} from "../features/student/studentSlice";
import React, { useEffect } from "react";

const StudentForm = ({
  editStudent,
  setEditStudent,
}) => {

  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  useEffect(() => {
  if (editStudent) {
    reset(editStudent);
  }
}, [editStudent, reset]);

 const onSubmit = (data) => {
  if (editStudent) {
    dispatch(
      updateStudent({
        ...data,
        id: editStudent.id,}));
setEditStudent(null);
} else {
    dispatch(
      addStudent({...data, id: Date.now() })
    );
  }
  reset();
};

  return (
    <div className="max-w-xl mx-auto mt-10 border-white/20 bg-white/10 backdrop-blur-md p-6 shadow-xl text-white  border rounded-lg ">
      <h2 className="text-2xl font-bold mb-5">
        Student Form
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input type="text"
          placeholder="Enter Name"
          {...register("name", { required: true })}
          className="w-full border p-3 rounded"
        />
        <input
          type="email"
          placeholder="Enter Email"
          {...register("email", { required: true })}
          className="w-full border p-3 rounded"
        />
        <input
          type="text"
          placeholder="Enter Course"
          {...register("course", { required: true })}
          className="w-full border p-3 rounded"
        />
        <button className="bg-blue-600 text-white px-5 py-2 rounded">
          Add Student </button>
      </form>

    </div>
  );
};

export default StudentForm;