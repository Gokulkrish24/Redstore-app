import { Link } from 'react-router-dom';
import Producd_details from './product_details';
import './Allproducts.css'

function Allproducts()  {
    return(
        <>

            <div className="small-container">
                <div className="row-2">
                    <h2>All Products</h2>
                    <select name="" id="">
                        <option value="">Default Sorting</option>
                        <option value="">Sort by price</option>
                        <option value="">Sort by popularity</option>
                        <option value="">Sort by Rating</option>
                        <option value="">Sort by sale</option>
                    </select>
                </div>
                <div className="row">
                    <div className="col-4">
                        <Link to="/product_details"><img src="./src/assets/images/product-1.jpg" alt="" ></img></Link>
                        <h4>Red Printed T-Shirt</h4>
                        <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa-regular fa-star"></i>
                        </div>
                        <p>$50.00</p>
                    </div>
                    <div className="col-4">
                        <img src="./src/assets/images/product-2.jpg" ></img>
                        <h4>Red Printed T-Shirt</h4>
                        <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa-solid fa-star-half-stroke"></i>
                        <i className="fa-regular fa-star"></i>
                        </div>
                        <p>$50.00</p>
                    </div>
                    <div className="col-4">
                        <img src="./src/assets/images/product-3.jpg" ></img>
                        <h4>Red Printed T-Shirt</h4>
                        <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa-regular fa-star"></i>
                        </div>
                        <p>$50.00</p>
                    </div>
                    <div className="col-4">
                        <img src="./src/assets/images/product-4.jpg" ></img>
                        <h4>Red Printed T-Shirt</h4>
                        <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa-solid fa-star-half-stroke"></i>
                        </div>
                        <p>$50.00</p>
                    </div>
                </div>
                <div className="row">
                    <div className="col-4">
                        <img src="./src/assets/images/product-5.jpg" ></img>
                        <h4>Red Printed T-Shirt</h4>
                        <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa-regular fa-star"></i>
                        </div>
                        <p>$50.00</p>
                    </div>
                    <div className="col-4">
                        <img src="./src/assets/images/product-6.jpg" ></img>
                        <h4>Red Printed T-Shirt</h4>
                        <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa-solid fa-star-half-stroke"></i>
                        <i className="fa-regular fa-star"></i>
                        </div>
                        <p>$50.00</p>
                    </div>
                    <div className="col-4">
                        <img src="./src/assets/images/product-7.jpg" ></img>
                        <h4>Red Printed T-Shirt</h4>
                        <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa-regular fa-star"></i>
                        </div>
                        <p>$50.00</p>
                    </div>
                    <div className="col-4">
                        <img src="./src/assets/images/product-8.jpg" ></img>
                        <h4>Red Printed T-Shirt</h4>
                        <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa-solid fa-star-half-stroke"></i>
                        </div>
                        <p>$50.00</p>
                    </div>
                </div>
                <div className="row">
                    <div className="col-4">
                        <img src="./src/assets/images/product-9.jpg" ></img>
                        <h4>Red Printed T-Shirt</h4>
                        <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa-regular fa-star"></i>
                        </div>
                        <p>$50.00</p>
                    </div>
                    <div className="col-4">
                        <img src="./src/assets/images/product-10.jpg" ></img>
                        <h4>Red Printed T-Shirt</h4>
                        <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa-solid fa-star-half-stroke"></i>
                        <i className="fa-regular fa-star"></i>
                        </div>
                        <p>$50.00</p>
                    </div>
                    <div className="col-4">
                        <img src="./src/assets/images/product-11.jpg" ></img>
                        <h4>Red Printed T-Shirt</h4>
                        <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa-regular fa-star"></i>
                        </div>
                        <p>$50.00</p>
                    </div>
                    <div className="col-4">
                        <img src="./src/assets/images/product-12.jpg" ></img>
                        <h4>Red Printed T-Shirt</h4>
                        <div className="rating">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa-solid fa-star-half-stroke"></i>
                        </div>
                        <p>$50.00</p>
                    </div>
                </div>
                <div className="page-btn">
                    <span>1</span>
                    <span>2</span>
                    <span>3</span>
                    <span>4</span>
                    <span>→</span>
                </div>
            </div>
                
        </>
    )
}
export default Allproducts;