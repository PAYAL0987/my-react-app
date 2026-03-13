import React, { useEffect } from "react";

function GitHub() {
    //const [data, setData] = useSate([])
    //useInsertionEffect(() => {
      //  fetch('https://api.githubcom/user/payalchaudhary')
       // .then(Response => Response.jose())
       // .then(data => {
           // console.log(data);
           // setData(data)
      //  })
   // } [])

    return (
       <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>Github followers: {data.followers}
    <img src={data.avatar_url} alt="Git picture" width={300} />
    </div>
    )
}

export default GitHub

export const githubInfoLoader = async () =>{
    const response = awit fetch('https://api.github.com/user/payalchaudhary')
     return response.json()
}