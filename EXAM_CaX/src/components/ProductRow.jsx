import React from 'react';

function ProductRow({ product, index }) {
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('vi-VN').format(value) + ' đ';
    };

    return (
        <tr className="text-center">
            <td className="text-secondary fw-semibold">{index + 1}</td>

            <td className="text-start ps-3 text-dark">{product.name}</td>
            <td className="text-muted">{product.category}</td>
            <td className="font-monospace text-dark fw-semibold">{formatCurrency(product.price)}</td>
            <td>
               
                {product.status === 'Còn hàng' ? (
                    <span className="badge bg-success-subtle text-success border border-success-subtle px-2 py-1">Còn hàng</span>
                ) : (
                    <span className="badge bg-danger-subtle text-danger border border-danger-subtle px-2 py-1">Hết hàng</span>
                )}
            </td>
        </tr>
    );
}

export default ProductRow;