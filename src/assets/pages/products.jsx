import { useState, useEffect } from "react";
import { Link } from "react-router";
function Products() {

    const URL_API = "https://fakestoreapi.com/products"

    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch(URL_API)
            .then((response) => {
                return response.json();
            })
            .then((json) => {
                console.log(json);
                setProducts(json)
            });
    }, []);

    return (
        <div>
            <h2>Prodotti</h2>

            {products.map((product) => (
                <div key={product.id}>
                    <img src={product.image} alt={product.title} width="100" />
                    <h3>
                        <Link to={`/products/${product.id}`}>
                            {product.title}
                        </Link>
                    </h3>
                    <p>{product.category}</p>
                    <p>{product.price} €</p>
                </div>
            ))}
        </div>
    );
}
export default Products