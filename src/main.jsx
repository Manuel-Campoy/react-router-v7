import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router'
import RootLayout from './layouts/RootLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import TasksPage, { tasksLoader } from './pages/TasksPage.jsx'
import TaskDetailPage, { taskDetailLoader } from './pages/TaskDetailPage.jsx'
import NewTaskPage, { newTaskAction } from './pages/NewTaskPage.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children:[
      {
        index: true,
        element: <HomePage />
      },
      {
        path: '/about',
        element: <AboutPage />
      },
      {
        path: '/tasks',
        element: <TasksPage />,
        loader: tasksLoader
      },
      {
        path: '/tasks/new',
        element: <NewTaskPage />,
        action: newTaskAction
      },
      {
        path: '/tasks/:id',
        element: <TaskDetailPage />,
        loader: taskDetailLoader
      }
    ]
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
