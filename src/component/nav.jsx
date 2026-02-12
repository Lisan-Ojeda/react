import '../assets/css/navbar.css'
import Carrito from './carrito.jsx'
import Logosrc from '../assets/perfumes/essenza.jpg'

const  Navbar = () =>{
 return <>
 <nav className="navbar">
    <a href=""><img src={Logosrc} alt='logo' className='logo' /> </a>
    <a className='enlace-nav' href="">hombres</a>
    <a className='enlace-nav'href="">mujeres</a>
    <a className='enlace-nav' href="">ofertas</a>
    
    <Carrito/>


 </nav>
 </>
}

export default Navbar