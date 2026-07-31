import {createBrowserRouter, Navigate, Outlet, RouterProvider} from 'react-router-dom'
import {Home} from './Components/Home'
import {Applayout} from  './Applayout/Applayout'
import { PopularMovies } from './Components/PopularMovies.jsx'
import { Login } from './Components/Login'
import { TopRated } from './Components/TopRated.jsx'
import { Upcoming } from './Components/Upcoming.jsx'
import { Search } from './Components/Search.jsx'
import { MovieDetail } from './Components/MovieDetail.jsx'
import { WatchMovie } from './Components/WatchMovie.jsx'

function App() {
  
  const PrivateRoutes = () =>{
    const isLogin = localStorage.getItem("isLogin") == "true"
    console.log(isLogin)
    return isLogin?<Outlet />:<Navigate to="/login" />
  }
  
  const router = createBrowserRouter([
    {
      path:"/login",
      element:<Login />
    },
    {
      element:<PrivateRoutes />,
      children:[
        {
          path:"/",
          element:<Applayout />,
          children:[
            {
              path:"/",
              element:<Home />
            },
            {
              path:"/popular_movies",
              element:<PopularMovies />
            },
            {
              path:"/top_rated",
              element:<TopRated />
            },
            {
              path:"/upcoming",
              element:<Upcoming />
            },
            {
              path:"/search",
              element:<Search />
            },
            {
              path:"/movie/:id",
              element:<MovieDetail />
            },
            {
              path:"/watchmovie/:id",
              element:<WatchMovie />
            }
          ]
        }
    ]
    }
  ])

  return (
    <>
        <RouterProvider router={router} />
    </>
  )
}

export default App
