import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Signup from './pages/Signup'
import { Toaster } from "react-hot-toast"
import { RouterProvider } from "react-router-dom"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Signup />
  },
  {
    path: "*",
    element: <div className='flex justify-center items-center h-screen bg-amber-400 text-[24px]'>Page not found</div>
  }
])

const App = () => {
  return (
    <>
      <Toaster position='top-center' />
      <RouterProvider router={router} />
    </>
  )
}

export default App