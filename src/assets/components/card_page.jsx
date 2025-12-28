import './card_page.css'

function Card_page() {
    return (
        <>
            <div className="small-container cart-page">
                <table>
                    <tr>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                    </tr>
                    <tr>
                        <td><div className="cart-info">
                            <img src="./src/assets/images/buy-1.jpg" alt=""></img>
                                <div>
                                    <p>Red Printe T-Shirt</p>
                                    <small>Price: $50.00</small> <br />
                                        <a href="">Remove</a>
                                </div>
                        </div>
                        </td>
                        <td><input type="number" defaultValue={1}></input></td>
                        <td>$50.00</td>

                    </tr>
                    <tr>
                        <td><div className="cart-info">
                            <img src="./src/assets/images/buy-2.jpg" alt=""></img>
                                <div>
                                    <p>Red Printe T-Shirt</p>
                                    <small>Price: $75.00</small> <br />
                                        <a href="">Remove</a>
                                </div>
                        </div>
                        </td>
                        <td><input type="number" defaultValue={1}></input></td>
                        <td>$75.00</td>

                    </tr>
                    <tr>
                        <td><div className="cart-info">
                            <img src="./src/assets/images/buy-3.jpg" alt=""></img>
                                <div>
                                    <p>Red Printe T-Shirt</p>
                                    <small>Price: $100.00</small> <br/>
                                        <a href="">Remove</a>
                                </div>
                        </div>
                        </td>
                        <td><input type="number" defaultValue={1}></input></td>
                        <td>$100.00</td>

                    </tr>
                </table>
                <div className="total-price">
                    <table>
                        <tr>
                            <td>Subtotal</td>
                            <td>$225.00</td>

                        </tr>
                        <tr>
                            <td>Tax</td>
                            <td>$35.00</td>

                        </tr>
                        <tr>
                            <td>Sub</td>
                            <td>$255.00</td>

                        </tr>
                    </table>
                </div>
            </div>
        </>
    )
}
export default Card_page;