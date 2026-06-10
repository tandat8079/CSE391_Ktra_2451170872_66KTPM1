import React, { useState } from 'react';
import Header from './components/Header';
import ProductForm from './components/ProductForm';
import ProductTable from './components/ProductTable';
import { initialProducts } from './data/data';

function App() {
// state quản lí danh sách sản phẩm
    const [products, setProducts] = useState(initialProducts);


    const handleAddProduct = (newProduct) => {
        setProducts([...products, newProduct]);
    };

    return (
        <div className="bg-light py-4" style={{ minHeight: '100vh' }}>
            <div className="container" style={{ maxWidth: '1250px' }}>
                

                <Header />



                <div className="row g-4 mt-2">

                    <div className="col-12 col-lg-4">
                        <ProductForm onAddProduct={handleAddProduct} />
                    </div>

                    <div className="col-12 col-lg-8">
                        <ProductTable products={products} />
                    </div>
                </div>

            </div>
        </div>
    );
}

export default App;