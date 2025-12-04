'use client'
import React, { createContext } from 'react'
import { redirect } from 'next/navigation'
import { influencer } from '@/app/interfaces'
import influencers from '@/influencer_liste.json'

let favoriteContext : object[] = []
export default function Home() {
  let profile : influencer
  const [data, setData] = React.useState(influencers)
  const [showDetails, setshowDetails] = React.useState(false)
  const [id, setId] = React.useState(0)
  const [selectedOption, setSelectedOption] = React.useState(null)
  const [text, setText] = React.useState("")
  const handleChange = (event : object | any): void => {
    setSelectedOption(event.target.value);
  }
  const handleType = (event : object | any): void => {
    setText(event.target.value);
  }
  const handleSearch = (): void => {
    console.log("option selected", selectedOption)
    let inflProfiles : Array<influencer> = []
    if (selectedOption) {
        switch (selectedOption) {
          case "name": 
            influencers.filter((infl : influencer) => {
              if (infl.name === text) {
                inflProfiles.push(infl)                
              }
            })
            setData(inflProfiles)            
          case "topics": 
            influencers.filter((infl : influencer) => {
              if (infl.topics.includes(text)) {
                inflProfiles.push(infl) 
              }             
            }) 
            setData(inflProfiles)
          case "gender": 
            influencers.filter((infl : influencer) => {
              if (infl.gender === text) {
                inflProfiles.push(infl) 
              }             
            }) 
            setData(inflProfiles)
          case "platform": 
            influencers.filter((infl : influencer) => {
              if (infl.platform.includes(text)) {
                inflProfiles.push(infl) 
              }             
            }) 
            setData(inflProfiles)
          case "genderCombined": 
            influencers.filter((infl : influencer) => {
              console.log("preis", text.split(",")[0], text.split(",")[1])             
              if ((infl.gender === text.split(",")[0]) && infl.platform.includes(text.split(",")[1])) {
                inflProfiles.push(infl)
              }             
            }) 
            setData(inflProfiles)                   
        }
    }  
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <ul>
           <pre style={{ background: "#f4f4f4", padding: "10px" }}>
              <div className="button-bar">
                <div>
                  <div className="search-bar">
                    <h2>Search:</h2>
                    <input
                      type="text"
                      value={text}
                      checked={selectedOption === "Type"}
                      placeholder="Type value..."
                      onChange={handleType}
                    />
                    <button onClick={handleSearch}>Click to start Search</button>
                  </div>
                  <div className='options'>
                    <label>
                      <input
                        type="radio"
                        value="name"
                        checked={selectedOption === "name"}
                        onChange={handleChange}
                      />
                      <span> Name</span>
                    </label>
                    <label>
                      <input
                        type="radio"
                        value="topics"
                        checked={selectedOption === "topics"}
                        onChange={handleChange}
                      />
                      <span> Topics</span>
                    </label>
                    <label>
                      <input
                        type="radio"
                        value="gender"
                        checked={selectedOption === "gender"}
                        onChange={handleChange}
                      />
                      <span> Gender</span>
                    </label>
                    <label>
                      <input
                        type="radio"
                        value="platform"
                        checked={selectedOption === "platform"}
                        onChange={handleChange}
                      />
                      <span> Platform</span>
                    </label>
                    <label>
                      <input
                        type="radio"
                        value="genderCombined"
                        checked={selectedOption === "genderCombined"}
                        onChange={handleChange}
                      />
                      <span> Gender,platform</span>
                    </label>   
                  </div>    
                </div>    
                <button onClick={() => redirect('/favorites')} className="favorites">Click to show Favorites</button>                                       
              </div>
              {
                data.map((infl : influencer) => {
                  profile = data[id]
                  return (                    
                      <li key={infl.id} className="profile-container">
                        <div className="profile-name-bar">
                          <div >{`${ infl.name }`}</div>
                          <img src="profile.png" className="avatar"/> 
                        </div>
                        <div className='profile-button-bar'>
                          <button className="button-details" onClick={() => { setshowDetails(true);setId(data.indexOf(infl));
                          }}>Click to show details</button>
                          <button onClick={() => { favoriteContext.push(data[data.indexOf(infl)]) }} className="button-like">
                            ❤️ Click to add to favorites</button>
                        </div>                      
                        {
                          showDetails && (
                            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" onClick={() => { 
                              setshowDetails(false)}}></div>
                          )
                        } 
                        {                          
                          showDetails && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center">
                              <div className="bg-white p-6 rounded-lg shadow-xl w-80 relative">
                                <button onClick={() => { setshowDetails(false) }} className="absolute top-2 right-2 text-gray-500">
                                  ✕
                                </button>                             
                                <h2 className="text-lg font-bold mb-3">{ profile.name }</h2>                              
                                <div>{`Gender: ${ profile.gender }`}</div>
                                <div>{`Age: ${ profile.age }`}</div>
                                <div>{`Platform: ${ profile.platform }`}</div>
                                <div>{`Followers: ${ profile.followers }`}</div>
                                <div>{`Engagement Rate: ${ profile.engagementRate }`}</div>
                                <div>{`AvgLikes: ${ profile.avgLikes }`}</div>
                                <div>{`AvgComments: ${ profile.avgComments }`}</div>
                                <div>{`Topics: ${ profile.topics }`}</div>
                                <div>{`Location: ${ profile.location } `}</div>
                              </div>
                            </div>
                          )
                        }                                                
                      </li>                    
                  )
                }
              )}          
           </pre>
        </ul>
      </main>
    </div>
  )
}

export const favorites = createContext(favoriteContext)