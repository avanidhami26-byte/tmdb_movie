import React, { useEffect, useState } from 'react'
import { getTopRated } from '../Api/movie'
import { ShowMovie } from './showMovie'

export const TopRated = () => {

    const [movie,setMovie] = useState([])

    const getdata=async()=>{

        try{
            const res = await getTopRated()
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
