import Card from "./Card";

function ProductList() {

  const products = [
    { id: 1, name: "MacBook Pro", price: 1999 },
    { id: 2, name: "iPhone 15", price: 999 },
    { id: 3, name: "AirPods Pro", price: 249 }
  ];

  return (
    <>
      <div className="product-grid">
        {products.map((product) => (
          <Card key={product.id} title={product.name}>
            <p className="price">${product.price}</p>
          </Card>
        ))}
      </div>
    </>
  );
}

export default ProductList;
