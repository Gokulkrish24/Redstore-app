import { Link } from "react-router-dom"
import './home.css'



function Nav_bar() {
    return (
        <>  
            <div className="navbar">
                <div class="logo">
                    <Link to="/"><img src="./src/assets/images/logo.png" width="125px" alt="" /></Link>
                </div>
                
                <nav>
                    <ul>
                        <li><Link to="/home">Home</Link></li>
                        <li><Link>About</Link></li>
                        <li><Link to="/Products">Products</Link></li>
                        <li><Link>Contact</Link></li>
                        <li><Link to="/Account">Account</Link></li>
                    
                    </ul>
                </nav>
                <Link to="/cart_page"><img src="./src/assets/images/cart.png" width="30px" height="30px" alt=""/></Link>
                <img src="./images/menu.png" class="menu-icon" onclick="menutoggle()"></img>
            </div>






        </>
    )
}
export default Nav_bar;