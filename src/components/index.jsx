import React from 'react'
import { useNavigate } from "react-router-dom";
import mole from "../assets/mole.png";

function Index() {
     const navigate = useNavigate();
  return (
<div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 via-gray-800 to-black">

  {/* Title */}
  <h1
  className="
    text-center
    text-4xl
    sm:text-5xl
    md:text-6xl
    font-bold
    bg-gradient-to-r
    from-pink-500
    via-purple-500
    to-blue-500
    bg-clip-text
    text-transparent
    mb-4
    px-4
  "
  style={{ fontFamily: "Luckiest Guy" }}
>
  Whack-a-Rabbit
</h1>

  {/* Hole */}
 <div className="relative w-30 h-34 flex justify-center items-end">

  {/* Hide the rabbit inside the hole */}
  <div className="absolute bottom-6 w-32 h-32 overflow-hidden flex justify-center">
    <img
      src={mole}
      alt="Rabbit"
      className="animate-rabbit"
    />
  </div>

  {/* Hole */}
  <div className="absolute bottom-0 w-36 h-10 bg-black rounded-full border-4 border-gray-700 shadow-xl z-10"></div>

</div>

  {/* Button */}
  <button  onClick={() => navigate("/rabbit")} className="mt-12 px-10 py-4 text-xl font-bold text-white rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:scale-110 hover:shadow-xl border-none transition-all duration-300">
    Start Game
  </button>

</div>
      )
}

export default Index