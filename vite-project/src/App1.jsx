import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./App.css";
function App1() {
const refemail=useRef();
const refpassword=useRef();
const navigate=useNavigate();

async function handleSubmit() {
    const email=refemail.current.value;
    const password=refpassword.current.value;

    try {
      const res = await axios.post("http://localhost:3000/signin", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      navigate("/app2");
      
    } catch (err) {
      alert(err.response.data.message);
    }
    console.log("done")
  }

  return (
    <>
      <div className="bg-[#B8EFC0] h-screen w-screen flex font-poppins">

        <div className="bg-[#91BBD9] sm:w-[50%] w-[70%] h-[60%] mx-auto my-auto rounded-3xl">
          <p className="text-center my-[1rem]">Signup/Login</p>
          <div className="grid grid-cols-10 my-[3rem] mx-[1rem]">
            <p className="col-span-3">Email: </p>
            <input ref={refemail} className="col-span-7 h-[2rem] rounded-[5px]" type="text" />
          </div>
          <div className="grid grid-cols-10 my-[3rem] mx-[1rem]">
            <p className="col-span-3">Password: </p>
            <input ref={refpassword} className="col-span-7 h-[2rem] rounded-[5px]" type="password" />
          </div>
          <div className="my-[4.5rem] text-center">
            <button className="border p-2 rounded-2xl bg-slate-50" onClick={handleSubmit}>Enter..</button>
          </div>
        </div>
      </div>
    </>
  )
}
export default App1;
