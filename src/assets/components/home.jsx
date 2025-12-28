import './home.css'
import './Allproducts'
import './card_page'
import Header from './header';
import { Link } from "react-router-dom"


// let MenuItems = document.getElementById("MenuItems");
//         MenuItems.style.maxHeight = "0px";
//         menutoggle(MenuItems);
// function menutoggle(MenuItems)
//         {
//             if(MenuItems.style.maxHeight == "0px")
//             {
//                 MenuItems.style.maxHeight = "200px";
//             }
//             else
//             {
//                 MenuItems.style.maxHeight = "0px";
//             }
//         }

function Home() {

    return (
        <>
            <Header/>

            {/* <!------ featured categories -------> */}
            <div className="categories">
                <div className="small-container">
                    <div className="row">
                        <div className="col-3">
                            <img src="./src/assets/images/category-1.jpg"></img>
                        </div>
                        <div className="col-3"><img src="./src/assets/images/category-2.jpg"></img></div>
                        <div className="col-3"><img src="./src/assets/images/category-3.jpg"></img></div>
                    </div>
                </div>

            </div>
            {/* <!------ featured categories -------> */}
            <div className="small-container">
                <h2 className="title1">Featured Products</h2>
                <div className="row">
                    <div className="col-4">
                        <Link to="/product_details"><img src="./src/assets/images/product-1.jpg" alt=""></img></Link>
                        <a href="product-details.html"><h4>Red Printed T-Shirt</h4></a>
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
                <h2 className="title1">Latest Products</h2>
                <div className="row">
                    <div className="col-4">
                        <img src="./src/assets/images/product-5.jpg" alt=""></img>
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
                        <img src="./src/assets/images/product-6.jpg" alt=""></img>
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
                        <img src="./src/assets/images/product-7.jpg" alt=""></img>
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
                        <img src="./src/assets/images/product-8.jpg" alt=""></img>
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
                <div className="row">
                    <div className="col-4">
                        <img src="./src/assets/images/product-9.jpg" alt=""></img>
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
                        <img src="./src/assets/images/product-10.jpg" alt=""></img>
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
                        <img src="./src/assets/images/product-11.jpg" alt=""></img>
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
                        <img src="./src/assets/images/product-12.jpg" alt=""></img>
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
            {/* <!-- -------offer-------- --> */}
            <div className="offer">
                <div className="small-container">
                    <div className="row">
                        <div className="col-2">
                            <img src="./src/assets/images/exclusive.png" className="offer-img" alt=""></img>
                        </div>
                        <div className="col-2">
                            <p>Exclusively Available on Redstore</p>
                            <h1>Smart Band 4</h1>
                            <small>The Mi Smart Band 4 feature a 39.9% larger(than Mi Band 3)AMOLED color full-touch display with adjustable brightness, so everything is clear as can be.</small><br />
                            <a href="" className="btn">Buy Now &#10132;</a>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- -------- testimonial------ --> */}
            <div className="testimonial">
                <div className="small-container">
                    <div className="row">
                        <div className="col-3">
                            <i className="fa fa-quote-left"></i>
                            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima quaerat doloribus eius sunt architecto exercitationem reprehenderit voluptatibus id accusamus tempore quisquam porro fugit, aliquam reiciendis delectus nulla vitae beatae qui.</p>
                            <div className="rating">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-solid fa-star-half-stroke"></i>
                            </div>
                            <img src="./src/assets/images/user-1.png" alt=""></img>
                            <h3>Sean Paker</h3>
                        </div>
                        <div className="col-3">
                            <i className="fa fa-quote-left"></i>
                            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima quaerat doloribus eius sunt architecto exercitationem reprehenderit voluptatibus id accusamus tempore quisquam porro fugit, aliquam reiciendis delectus nulla vitae beatae qui.</p>
                            <div className="rating">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-solid fa-star-half-stroke"></i>
                            </div>
                            <img src="./src/assets/images/user-2.png" alt=""></img>
                            <h3>Mike Smith</h3>
                        </div>
                        <div className="col-3">
                            <i className="fa fa-quote-left"></i>
                            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima quaerat doloribus eius sunt architecto exercitationem reprehenderit voluptatibus id accusamus tempore quisquam porro fugit, aliquam reiciendis delectus nulla vitae beatae qui.</p>
                            <div className="rating">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-solid fa-star-half-stroke"></i>
                            </div>
                            <img src="./src/assets/images/user-3.png" alt=""></img>
                            <h3>Mabel Joe</h3>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- ---------- brands --------- --> */}
            <div className="brands">
                <div className="small-container">
                    <div className="row">
                        <div className="col-5">
                            <img src="./src/assets/images/logo-godrej.png" alt=""></img>
                        </div>
                        <div className="col-5">
                            <img src="./src/assets/images/logo-oppo.png" alt=""></img>
                        </div>
                        <div className="col-5">
                            <img src="./src/assets/images/logo-coca-cola.png" alt=""></img>
                        </div>
                        <div className="col-5">
                            <img src="./src/assets/images/logo-paypal.png" alt=""></img>
                        </div>
                        <div className="col-5">
                            <img src="./src/assets/images/logo-philips.png" alt=""></img>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )

}
export default Home;