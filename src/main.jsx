import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import App from './App.jsx'
import Adicionar from './Adicionar.jsx'; 
import Pesquisa from './Pesquisa.jsx';
import Comentarios from './Comentarios.jsx';

const router = createBrowserRouter([
  { path: "/", Component: App },
  { path: "adicionar", Component: Adicionar }, 
  { path: "pesquisa", Component: Pesquisa },
  { path: "comentarios/:jogoId", Component: Comentarios }, 
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)