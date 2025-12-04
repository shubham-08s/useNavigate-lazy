import {lazy, Suspense} from 'react'
import {BrowserRouter , Routes , Route, useNavigate} from 'react-router-dom'
import './App.css'
//import {Dashboard} from './components/Dashboard'
const Dashboard = lazy(()=>import('./components/Dashboard')) 
const Landing = lazy(()=> import('./components/Landing'))

function App() {
 

return(<>


<BrowserRouter>
<Appbar />

  <Routes>
    
   <Route path='/dashboard' element={<Suspense fallback={"loading..."} ><Dashboard/> </Suspense> }  />
   <Route path="/" element={<Landing/>} />
  </Routes>
</BrowserRouter>

</>)

function Appbar(){
   const khandala = useNavigate();
  
  return <div>
  <button onClick={()=>khandala("/")}>Landing</button>
  <button onClick={()=> khandala("/dashboard")}>Dashboard</button>
</div>

}


  
}

export default App
