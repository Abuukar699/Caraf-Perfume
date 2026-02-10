import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="w-[600px] h-[500px] border-0 mx-auto mt-30 bg-amber-500 shadow-2xl rounded">
      <h1 className="text-center text-2xl text-shadow-blue-400 font-bold mt-20">
        Login Form
      </h1>

      <form className=" ml-20 mt-20 flex flex-col ">
        <label className="mr-3 text-3xl  mb-3 ">Email:</label>
        <input
          className="w-100 p-3 mr-3 bg-white border-0 rounded"
          type="Email"
          placeholder="Enter Your Email"
          flex-1
        />

        <label className="mr-3 text-3xl mt-3 ">Password:</label>
        <input
          className="w-100  p-3 mr-3 bg-white border-0 rounded mt-3"
          type="password"
          pl
          aceholder="Enter Your Password"
        />

        <button className="w-100 h-10 bg-blue-500 mt-10 text-white hover:bg-blue-600 text-2xl font-bold">
          Login
        </button>

        <p>Don't have Account? </p>
        <Link to="/login">Login</Link>
      </form>
    </div>
  );
}

export default Register;
