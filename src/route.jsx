import MatterPage from './pages/MatterPage'
import HomePage from './pages/HomePage'

const routes = [
    {
        path: '/', component:  <HomePage /> 
    },
    {
        path: '/matters', component: <MatterPage /> 
    }
]

export default routes;