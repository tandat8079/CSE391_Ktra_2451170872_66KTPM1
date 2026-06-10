import React, { useState } from 'react';

function ProductForm({ onAddProduct }) {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [price, setPrice] = useState('');
    const [status, setStatus] = useState('Còn hàng');
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim() || !category || !price.trim() || !status) {
            setErrorMsg("Không được để trống các trường!");
            return;
        }
        if (name.trim().length > 30) {
            setErrorMsg("Tên sản phẩm tối đa 30 ký tự!");
            return;
        }
        if (isNaN(price) || Number(price) <= 0) {
            setErrorMsg("Giá sản phẩm phải là số dương!");
            return;
        }

        setErrorMsg('');
        onAddProduct({
            id: Date.now(),
            name: name.trim(),
            category,
            price: Number(price),
            status
        });
        handleReset();
    };

    const handleReset = () => {
        setName('');
        setCategory('');
        setPrice('');
        setStatus('Còn hàng');
        setErrorMsg('');
    };

    return (
        // Thêm text-start để ép toàn bộ label và ô nhập canh lề trái chuẩn bài
        <div className="card p-4 shadow-sm border-0 rounded-3 bg-white text-start">
            <h5 className="fw-bold mb-1 text-dark">Thêm sản phẩm mới</h5>
            <p className="text-muted small mb-4">Nhập đầy đủ thông tin để thêm sản phẩm vào danh sách.</p>
            
            {errorMsg && (
                <div className="alert alert-danger py-2 px-3 small fw-semibold mb-3 border-0">
                    {errorMsg}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label small fw-bold text-secondary">Tên sản phẩm</label>
                    <input type="text" className="form-control form-control-sm" placeholder="Nhập tên sản phẩm" value={name} onChange={e => setName(e.target.value)} />
                </div>
                
                <div className="mb-3">
                    <label className="form-label small fw-bold text-secondary">Danh mục</label>
                    <select className="form-select form-select-sm" value={category} onChange={e => setCategory(e.target.value)}>
                        <option value="">-- Chọn danh mục --</option>
                        <option value="Điện thoại">Điện thoại</option>
                        <option value="Máy tính bảng">Máy tính bảng</option>
                        <option value="Phụ kiện">Phụ kiện</option>
                        <option value="Laptop">Laptop</option>
                        <option value="Tai nghe">Tai nghe</option>
                    </select>
                </div>

                <div className="mb-3">
                    <label className="form-label small fw-bold text-secondary">Giá</label>
                    <input type="text" className="form-control form-control-sm" placeholder="Nhập giá" value={price} onChange={e => setPrice(e.target.value)} />
                </div>

                <div className="mb-4">
                    <label className="form-label small fw-bold text-secondary">Trạng thái còn hàng</label>
                    <select className="form-select form-select-sm" value={status} onChange={e => setStatus(e.target.value)}>
                        <option value="Còn hàng">Còn hàng</option>
                        <option value="Hết hàng">Hết hàng</option>
                    </select>
                </div>

                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary btn-sm flex-grow-1 py-2 fw-semibold">Thêm sản phẩm</button>
                    <button type="button" className="btn btn-outline-secondary btn-sm py-2 px-3" onClick={handleReset}>Làm mới form</button>
                </div>
            </form>
        </div>
    );
}

export default ProductForm;