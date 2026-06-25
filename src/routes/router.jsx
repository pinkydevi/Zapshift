import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import Coverage from "../pages/coverage/Coverage";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/auth/login/Login";
import Register from "../pages/auth/register/Register";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children:[
        {
            index:true,
            Component:Home
        },
        {
         path: "coverage", 
         
        Component: Coverage,
        loader: () => fetch('warehouses.json').then(res => res.json())
        }
    ]
    
    
  },
  
    {
      path:"/",
      Component:AuthLayout,
      children:[
        {
          index:true,
          path:"/login",
          Component:Login
        },
        {
          path:"/register",
          Component:Register
        }
      ]

    }
  
]);