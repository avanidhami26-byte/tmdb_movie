import React, { useEffect, useState } from 'react'
import { getUpcoming } from '../Api/movie'
import { ShowMovie } from './showMovie'

export const Upcoming = () => {

    const [movie,setMovie] = useState([])

    const getdata=async()=>{

        try{
            const res=await getUpcoming()
            setMovie(res.data.results)
        }catch(error){
            console.log(error)
        }
    }

    useEffect(()=>{
        getdata()
    },[])
  
    return (
        <ShowMovie movie={movie} />
  )
}