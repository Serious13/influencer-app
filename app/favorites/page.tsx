'use client'
import React, { useContext } from 'react'
import { favorites } from '@/app/influencer/page'

export default function Favorites() {
  const profiles =  useContext(favorites)
  const [favoriteList, updateFavorites] = React.useState(profiles)
  console.log("level", favoriteList)
  const removeProfile = (favorites : Array<object>, favoriteId : number) => {    
    favorites.splice(favoriteId, 1) 
    updateFavorites([...favorites])
  }
  return (
      <>        
        <ul className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <pre style={{ background: "#f4f4f4", padding: "10px" }}>
              <h1 className="text-lg font-bold mb-3">Favorites</h1>
              {
                favoriteList.map((profile : {[key: string] : string | any}) => {
                  return(               
                    <li key={ profile.id } style ={{ padding: "10px" }}>
                      <div key={ profile.id }>
                        <h2 className="text-lg font-bold mb-3">{ profile.name }</h2>                              
                        <div>{`Gender: ${ profile.gender }`}</div>
                        <div>{`Age: ${ profile.age }`}</div>
                        <div>{`Platform: ${ profile.platform }`}</div>
                        <div>{`Followers: ${ profile.followers }`}</div>
                        <div>{`Engagement Rate: ${ profile.engagementRate }`}</div>
                        <div>{`AvgLikes: ${ profile.avgLikes }`}</div>
                        <div>{`AvgComments: ${ profile.avgComments }`}</div>
                        <div>{`Topics: ${ profile.topics }`}</div>
                        <div>{`Location: ${ profile.location }`}</div>
                      </div>
                      <button className="text-gray-500" style ={{ padding: "10px 0 0 0" }} onClick={() => removeProfile(favoriteList, favoriteList.indexOf(profile))}>Delete from favorites</button>                
                    </li> 
                  )
                })
              }          
            </pre>            
         </ul>  
      </> 
  )
}