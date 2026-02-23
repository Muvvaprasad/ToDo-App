import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "../node_modules/bootstrap/dist/css/bootstrap.css"
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css"
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
import { Provider } from 'react-redux'
import { CookiesProvider } from 'react-cookie'
import { TodoIndex } from './To-Do/todo-index.jsx'
import { TodoStore } from './To-Do/todo-store.jsx'
createRoot(document.getElementById('root')).render(
  <CookiesProvider>
     <Provider store={TodoStore}>
         <TodoIndex/>
     </Provider>
  </CookiesProvider>
)
