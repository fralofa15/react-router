import { useEffect, useState } from "react";
import { useParams } from "react-router";
function ProductDetail() {

    const { id } = useParams();

    const [product, setProduct] = useState(null);

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then((response) => {
                return response.json();
            })
            .then((json) => {
                console.log(json);
                setProduct(json);
            });
    }, [id]);

    if (product === null) {
        return (
            <div>
                <p>Caricamento...</p>
            </div>
        );
    }

    return (
        <div>
            <h2>{product.title}</h2>
            <img
                src={product.image}
                alt={product.title}
                width="200"
            />
            <p>{product.description}</p>
            <p>Categoria: {product.category}</p>
            <h3>{product.price} €</h3>
        </div>
    );
}
export default ProductDetail;