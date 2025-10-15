import './index.css'

import {createRoot } from "react-dom/client"
import { StrictMode } from 'react'

import { RouterProvider } from 'react-router-dom'


import MyRouter from "./MyRouter.jsx"

import 'bootstrap/dist/css/bootstrap.min.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
   
    <RouterProvider router={MyRouter} />

  </StrictMode>,
)
