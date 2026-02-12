import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Itemlistconteiner from './component/itemslistconteiner.jsx'
import Navbar from './component/nav.jsx'        
function App() {
 

  return (
    <>
    <Navbar/>
    <Itemlistconteiner mensaje='bienvenidos a esenza!'/>
    </>
  )
}

export default App

