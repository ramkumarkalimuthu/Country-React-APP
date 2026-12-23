import './Navbar.css'
import darkmode from '../assets/darkmode.png'
const Navbar = () => {
  return (
    
         <div className="navbar">
            <div className='container'>
       
        <nav>
            <h1>Where in the world?</h1>

            <div className="mode">
                <p ><span><img src={darkmode}/></span>Dark Mode</p>
            </div>

      
      
        </nav>
      </div>
    
    </div>


   
   
  )
}

export default Navbar;