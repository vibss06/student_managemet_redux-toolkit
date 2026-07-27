import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  students: [],
};

const studentSlice = createSlice({
  name: "student",

  initialState,

  reducers: {

    addStudent: (state, action) => {
      state.students.push(action.payload);
    },

    updateStudent: (state, action) => {
      const student = state.students.find(
        (item) => item.id === action.payload.id
      );

      if (student) {
        student.name = action.payload.name;
        student.email = action.payload.email;
        student.course = action.payload.course;
      }
    },

    deleteStudent: (state, action) => {
      state.students = state.students.filter(
        (item) => item.id !== action.payload
      );
    },

  },
});

export const { addStudent, updateStudent, deleteStudent } =
  studentSlice.actions;

export default studentSlice.reducer;