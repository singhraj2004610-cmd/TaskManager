import { Link } from "react-router-dom";
import photo from "../assets/photo.jpg";
function Home() {
  return (
    <>
    <div className="flex justify-between">
      <div className="">
        <h1 className="w-fit bg-blue-100 text-blue-500 rounded-lg px-2 mb-2">YOUR PRODUCTIVITY PARTNER</h1>
        <h5 className="text-4xl mb-2">Organize Your Work. Achieve More.</h5>
        <p className="text-slate-500">
          Manage your daily tasks, track progress, and stay focused on what
          matters most.
        </p>
        <div className="flex gap-6 mt-4">
          <Link
            to="/register"
            className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            Register
          </Link>
        </div>
      </div>
      <div className="">
        <img className="h-[600px] w-[500px] rounded-xl" src={photo} alt="" />
      </div>
    </div>
    </>
  );
}

export default Home;
