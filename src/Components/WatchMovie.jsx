import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getMovieVideo } from '../Api/movie'

export const WatchMovie = () => {

    const {id} = useParams()
    const [video,setVideo] = useState()

    const getVideo=async()=>{
        
        try{
            const res = await getMovieVideo(id)
            const trailer = res.data.results.find(
              (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer"
                );
                setVideo(trailer)

        }catch(error){
            console.log(error)
        }
    }

    useEffect(()=>{
        getVideo()
    },[])

  if(!video) return <p>"No Trailer Available"</p>

  return (
    <div className="container mt-4">
        <div className="ratio ratio-16x9 mx-auto" style={{ maxWidth: "800px" }}>
            <iframe
                width="800"
                height="450"
                src={`https://www.youtube.com/embed/${video.key}`}
                title={video.name}
                allowFullScreen
            />
        </div>
    </div>        
  )
}
