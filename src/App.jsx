import { useState,useEffect } from "react";

function App() {
  const [input,setInput] = useState("");

  const [profile,setProfile] = useState(null);

    async function findProfile() {
      const response = await fetch(`https://api.github.com/users/${input}`);
      const data = await response.json();
      if (data.message === "Not Found") {
       window.alert("Username not Found") 
       return;
      }
      console.log(data);
      
      setProfile(data);
      
    }
    
 
  return(
    <div className=" bg-gray-900 flex-col items-center p-8 min-h-screen text-center">
      <h1 className="text-4xl font-bold text-cyan-400 mb-8">Profile Finder</h1>
 <div className="flex gap-3 mb-4 justify-center items-center">
  <input className="bg-gray-700 text-white rounded-lg w-72 outline-none p-4"
            value={input} 
            onChange={(e) => setInput(e.target.value)} placeholder="Enter Github username"
        />

        <button className="bg-blue-500 hover:bg-blue-400 text-white font-bold px-6 py-3 rounded-lg transition" onClick={findProfile}>Search</button>
 </div>
      
     <div className="flex justify-center">
        {profile && (
        <div className="flex gap-8 mt-8 bg-gray-800 p-6 rounded-xl max-w-3xl ">
            <img className="w-48 rounded-lg" src={profile.avatar_url}/>
            <div className="flex flex-col gap-3">
                <h2 className="text-2xl font-bold text-white">{profile.login}</h2>
                <p className="text-gray-400">ID: {profile.id}</p>
                <p className="text-gray-400">Repo Count:{profile.public_repos}</p>
            </div>
        </div>
    )}
     </div>
        
    </div>
  )

}

export default App;