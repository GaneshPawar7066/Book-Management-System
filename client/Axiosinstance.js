import axios from "axios";

const Axiosinstance = axios.create({
  baseURL: "http://localhost:3000/book"
});

export default Axiosinstance;


// // src/api/bookApi.js
// import axios from "axios";

// const bookBaseURL = axios.create({
//   baseURL: "http://localhost:3000/book", // backend URL
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// export default bookBaseURL;

 
// import axios from 'axios'

// export const bookBaseURL=axios.create({
//     baseURL:"http://localhost:3000/book"
// })









