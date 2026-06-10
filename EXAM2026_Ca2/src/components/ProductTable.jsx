import React from 'react';
import ProductRow from './ProductRow';

function ProductTable({ products }) {
    return (
        <div className="card p-4 shadow-sm border-0 rounded-3 bg-white text-start h-100">
            <h5 className="fw-bold mb-1 text-dark">Danh sách sản phẩm</h5>
            <p className="text-muted small mb-4">Danh sách sản phẩm mẫu được hiển thị từ dữ liệu hệ thống.</p>
            
            <div className="table-responsive">
                <table className="table align-middle m-0 table-bordered">
                    <thead className="table-light text-secondary small fw-bold text-center">
                        <tr>
                            <th style={{ width: '60px' }}>STT</th>
                            <th className="text-start ps-3">TÊN SẢN PHẨM</th>
                            <th>DANH MỤC</th>
                            <th>GIÁ</th>
                            <th style={{ width: '130px' }}>TRẠNG THÁI</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((item, index) => (
                            <ProductRow key={item.id} product={item} index={index} />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ProductTable;