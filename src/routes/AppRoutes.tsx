import Alunos from '../pages/Alunos/index.tsx';
import Exercicios from '../pages/Exercicios/index.tsx'
import Pagamentos from '../pages/Pagamentos/index.tsx'
import Planos from '../pages/Planos/index.tsx'
import Professores from '../pages/Professores/index.tsx'
import Treinos from '../pages/Treinos/index.tsx'
import VisualizarAlunos from '../pages/VisualizarAlunos/index.tsx'
import VisualizarProfessores from '../pages/VisualizarProfessores/index.tsx'

import Signin from '../pages/Signin/index.tsx'
import Signup from '../pages/Signup/index.tsx'

import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";

import { DashboardLayout } from "../layouts/DashboardLayout";

const router = createBrowserRouter([
  //Rotas públicas
  {
    path:"/signin",
    element: <Signin />,
  },
  {
    path:"signup",
    element: <Signup />,
  },

  // Rotas que usam o DashboardLayout
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        path: "alunos",
        element: <Alunos />,
      },
      {
        path: "professores",
        element: <Professores />,
      },
      {
        path: "planos",
        element: <Planos />,
      },
      {
        path: "treinos",
        element: <Treinos />,
      },
      {
        path: "pagamentos",
        element: <Pagamentos />,
      },
      {
        path: "exercicios",
        element: <Exercicios />,
      },
      {
        path: "visualizar-alunos",
        element: <VisualizarAlunos />,
      },
      {
        path: "visualizar-professores",
        element: <VisualizarProfessores />,
      },
    ],
  },
]);

export function AppRoutes () {
  return <RouterProvider router={router}/>
}