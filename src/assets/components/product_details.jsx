import { useState } from 'react';
import './product_details.css'
// import { Link } from "react-router-dom";
function Producd_details() {
    // const images=["./src/assets/images/gallery-1.jpg","./src/assets/images/gallery-2.jpg","./src/assets/images/gallery-3.jpg","./src/assets/images/gallery-4.jpg"]
    
    const [mainimages, setMainimages] = useState("./src/assets/images/gallery-1.jpg");


    // Smalling[0].onclick = function()
    // {
    //     Producting.src = Smalling[0].src;
    // }
    //         let Producting = document.getElementById("productimg")
    // let Smalling = document.getElementsByClassName("small-img")
        // setMainimage("./src/assets/images/gallery-1.jpg");

// Smalling[1].onclick = function()
// {
//     Producting.src = Smalling[1].src;
// }
// Smalling[2].onclick = function()
// {
//     Producting.src = Smalling[2].src;
// }
// Smalling[3].onclick = function()
// {
//     Producting.src = Smalling[3].src;
// }
return (
    <>

        <div className="small-container single-product">
            <div className="row">
                <div className="col-2">
                    <img src={mainimages} alt="" width="100%" id="productimg"></img>
                    <div className="small-img-row">
                        <div className="small-img-col">
                            <img src="./src/assets/images/gallery-1.jpg" width="100%" alt="" className="small-img" onClick={()=> setMainimages("./src/assets/images/gallery-1.jpg") }></img>
                        </div>
                        <div className="small-img-col">
                            <img src="./src/assets/images/gallery-2.jpg" width="100%" alt="" className="small-img" onClick={()=>setMainimages("./src/assets/images/gallery-2.jpg")}></img>
                        </div>
                        <div className="small-img-col">
                            <img src="./src/assets/images/gallery-3.jpg" width="100%" alt="" className="small-img" onClick={()=>setMainimages("./src/assets/images/gallery-3.jpg")}></img>
                        </div>
                        <div className="small-img-col">
                            <img src="./src/assets/images/gallery-4.jpg" width="100%" alt="" className="small-img" onClick={()=>setMainimages("./src/assets/images/gallery-4.jpg")}></img>
                        </div>

                    </div>
                </div>
                <div className="col-2">
                    <p>Home / T-Shirt</p>
                    <h1>Red Printed T-Shirt By HRX</h1>
                    <h4>$50.00</h4>
                    <select name="" id="">
                        <option value="">Select Size</option>
                        <option value="">XXL</option>
                        <option value="">XL</option>
                        <option value="">Large</option>
                        <option value="">Medium</option>
                        <option value="">Small</option>
                    </select>
                    <input type="number" name="" id="" defaultValue="1"></input>
                    <a href="" className="btn">Add to Cart</a>
                    <h3>Product Details <i className="fa fa-solid fa-bars"></i> </h3> <br />
                    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vero quia illum alias voluptas delectus perferendis, saepe ad rerum totam ipsam, dicta reprehenderit molestiae illo cupiditate adipisci nisi non fugit vel.</p>

                </div>
            </div>
            {/* <!-- -----------title---------- --> */}
            <div className="small-container">
                <div className="row row-2">
                    <h2>Related Products</h2>
                    <p>View more</p>
                </div>
            </div>
            {/* <!-- -----------products--------- --> */}
            <div className="row">
                <div className="col-4">
                    <img src="./src/assets/images/product-1.jpg" alt=""></img>
                    <h4>Red Printed T-Shirt</h4>
                    <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-regular fa-star"></i>
                    </div>
                    <p>$50.00</p>
                </div>
                <div className="col-4">
                    <img src="./src/assets/images/product-2.jpg" alt=""></img>
                    <h4>Red Printed T-Shirt</h4>
                    <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-solid fa-star-half-stroke"></i>
                        <i className="fa fa-regular fa-star"></i>
                    </div>
                    <p>$50.00</p>
                </div>
                <div className="col-4">
                    <img src="./src/assets/images/product-3.jpg" alt=""></img>
                    <h4>Red Printed T-Shirt</h4>
                    <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-regular fa-star"></i>
                    </div>
                    <p>$50.00</p>
                </div>
                <div className="col-4">
                    <img src="./src/assets/images/product-4.jpg" alt=""></img>
                    <h4>Red Printed T-Shirt</h4>
                    <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-solid fa-star-half-stroke"></i>
                    </div>
                    <p>$50.00</p>
                </div>
            </div>
        </div>


    </>



)
    
}
export default Producd_details;