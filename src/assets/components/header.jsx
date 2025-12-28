// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
// import './Nav_bar'
import './header.css'



function Header() {
    return (
        <>      
            <div className='header'>
                <div className='container2'>                       
                    <div className="row">
                        <div className="col-2">
                            <h1>Give Your Workout<br />A New Style!</h1>
                            <p>Success isn't always about greatness. It's about
                                consistency. consistent<br />hard work gains success. greatness
                                will come.</p>
                            <a href="" className="btn">Explore Now &#10132;</a>
                        </div>
                        <div className="col-2">
                            <img src="./src/assets/images/image1.png" alt=""></img>
                        </div>
                    </div>
                </div>
            </div>
                


        </>
    )
}
export default Header;