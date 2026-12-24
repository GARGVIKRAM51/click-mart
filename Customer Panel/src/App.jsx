import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Signup from './pages/Signup'
import Login from './pages/Login'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Profile from './pages/Profile'
import Cart from './components/Cart'
import { Toaster } from "react-hot-toast"
import Orders from "./pages/Orders"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Signup />
  },
  {
    path: "/signup",
    element: <Signup />
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      { path: "dashboard", element: <Dashboard /> },
      { path: "products", element: <Products /> },
      { path: "profile", element: <Profile/> },
      { path: "cart", element: <Cart/> },
      { path: "orders", element: <Orders/> }
    ]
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