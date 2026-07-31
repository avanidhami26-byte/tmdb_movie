import React, { useState } from 'react'
import { useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
import { getmoviedata } from '../Api/movie'
import { ShowMovie } from './showMovie'

export const Home = () => {

  // const Navigate = useNavigate()
  const [movie,setMovie] = useState([])

  const getAllData=async()=>{
    try {
          const res = await getmoviedata()
          // console.log(res.data.results)
          setMovie(res.data.results)
        } catch (error) {
          console.log(error)
      }
  }

  useEffect(()=>{
    getAllData()
  },[])

  return (
    <ShowMovie movie={movie}/>
  )
}
