import { useState } from 'react';
import './login_page.css'

function Login_page() {
        const [islogin,setIslogin]= useState(true);
        const login =()=>{
            setIslogin(true);
        }
        const register=()=>{
            setIslogin(false);
        }
        
            

    return (
        <>
            {/* <!-- ----------login-page--------- --> */}
            <div className="account-login">
                <div className="container">
                    <div className="row">
                        <div className="col-2">
                            <img src="./src/assets/images/image1.png" alt="" />
                        </div>
                        <div className="col-2">
                            <div className="form-container">
                                <div className="form-btn">
                                    <span onClick={login}>Login</span>
                                    <span onClick={register}>Register</span>
                                    <hr id="indicator" style={{transform: islogin? "translateX(0px)":"translateX(100px)"} } />
                                </div>
                                <form action="" id="loginform" style={{transform: islogin? "translateX(0px)": "translateX(300px)"}}>
                                    <input type="text" placeholder="Username" />
                                    <input type="password" name="" id="" placeholder="Password" />
                                    <button type="submit" className="btn">Login</button>
                                    <a href="">Forget Password?</a>
                                </form>
                                <form action="" id="regform" style={{transform: (!islogin)? "translateX(300px)": "translateX(0px)"}}>
                                    <input type="text" name="" id="" placeholder="Username" />
                                    <input type="email" name="" id="" placeholder="Email-ID" />
                                    <input type="password" name="" id="" placeholder="Password" />
                                    <button type="submit" className="btn">Register</button>

                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
export default Login_page;