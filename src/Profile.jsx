import React from "react" 
import './App.css' 
import user from './assets/user.png' 
 
function Profile({name,role,title}) { 
  return ( 
    <> 
    <h2 className="mb-6 text-center text-3xl font-bold tracking-tight text-white">{title}</h2> 
    <div className="mx-auto flex w-full max-w-sm flex-col items-center rounded-2xl border border-white/10 bg-slate-800/90 p-8 text-center shadow-2xl shadow-black/30 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-indigo-500/10"> 
        <img src={user} alt="" className="h-32 w-32 rounded-full border-4 border-slate-600 object-cover shadow-lg ring-4 ring-slate-700/40" /> 
        <div className="mt-6 text-2xl font-bold tracking-wide text-white">
          {name}  
        </div>
        <div className="mt-2 text-base font-medium text-indigo-400">
          {role}  
        </div>
    </div> 
    </> 
  ) 
} 
 
export default Profile