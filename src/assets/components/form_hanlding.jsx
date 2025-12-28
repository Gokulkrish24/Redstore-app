import { useState } from "react"



export default function Form_handling(){
    const [user,setUser] = useState({});
    const [errors,setErrors] =useState({});


    function handle(e){
        setUser({
            ...user, [e.target.name] : e.target.value
        })
        // console.log(user);
        
        
    }
    function registered(e){
        e.preventDefault();
        if(isValidate(user)){
        console.log(user);
        }
        
    }

    function isValidate(user){
        let err={}
        let valid = true
        if (!user.username){
            err.username = "username is needed"
            valid = false
        }
        else if(user.username.length<5){
            err.username ="username must contain letters more than 5"
            valid = false
        }
        if (!user.password){
            err.password = "password is needed"
            valid = false
        }
        else if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()]).{8,}$/.test(user.password)){
            err.password ="password must contain 1 uppercase, 1 special char,1 number, alteat 8 letters"
            valid = false
        }
        if (!user.email){
            err.email = "email is needed"
            valid = false
        }
        else if(!/\S+@\S+\.\S+/.test(user.email)){
            err.email ="please enter the crt email-format"
            valid = false
        }
        setErrors(err);
        return valid

    }


    return(
        <>
        <div className="container w-25 mt-5 ">
            <h1>Sign up</h1>
            <form action="" onSubmit={registered}>
                <div className="text-center  ">
                    <input type="username" name="username" placeholder="enter username" onChange={handle} className="form-control" required />
                    {errors.username && <span style={ {color: 'red'}}>{errors.username}</span>}
                </div>
                <div className="text-center">
                    <input type="password" name="password" placeholder="enter password" onChange={handle} className="form-control"  required/>
                    {errors.password && <span style={ {color: 'red'}}>{errors.password}</span>}

                </div>
                <div className="text-center">
                    <input type="email" name="email" placeholder="enter email" onChange={handle} className="form-control" required />
                    {errors.email && <span style={ {color: 'red'}}>{errors.email}</span>}
                </div>
                <div className="text-center">
                    <select name="gender" className="text-center" onChange={handle} required>
                        <option  disabled selected>select gender</option>
                        <option value="male">male</option>
                        <option value="female">female</option>

                    </select>
                </div>
                <input type="submit" name="" id="" value="registered" />
            </form>
        </div>


        </>
    )
}