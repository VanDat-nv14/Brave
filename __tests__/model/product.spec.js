const Product = require('../../apps/model/product');

describe('Model Product', () => {
  describe('getAll', () => {
    it('trả về mảng sản phẩm', () => {
      const products = Product.getAll();
      expect(Array.isArray(products)).toBe(true);
      expect(products.length).toBeGreaterThanOrEqual(1);
    });

    it('mỗi phần tử có id, name, price, category', () => {
      const products = Product.getAll();
      const first = products[0];
      expect(first).toHaveProperty('id');
      expect(first).toHaveProperty('name');
      expect(first).toHaveProperty('price');
      expect(first).toHaveProperty('category');
    });
  });

  describe('add', () => {
    it('thêm sản phẩm mới và trả về product có id', () => {
      const countBefore = Product.getAll().length;
      const newProduct = Product.add({
        name: 'Test Product',
        category: 'flower gifts',
        price: 99,
        description: 'Mô tả test',
        tag: '',
        image: 'test.gif'
      });
      expect(newProduct).toHaveProperty('id');
      expect(newProduct.name).toBe('Test Product');
      expect(Product.getAll().length).toBe(countBefore + 1);
      // Dọn dẹp: xóa sản phẩm vừa thêm để không ảnh hưởng test khác
      Product.delete(newProduct.id);
      expect(Product.getAll().length).toBe(countBefore);
    });
  });

  describe('update', () => {
    it('cập nhật sản phẩm theo id', () => {
      const products = Product.getAll();
      const id = products[0].id;
      const oldName = products[0].name;
      const updated = Product.update(id, { name: 'Updated Name' });
      expect(updated).not.toBeNull();
      expect(updated.name).toBe('Updated Name');
      // Khôi phục tên cũ
      Product.update(id, { name: oldName });
    });
  });

  describe('delete', () => {
    it('xóa sản phẩm theo id và trả về true', () => {
      const added = Product.add({
        name: 'To Delete',
        category: 'flower gifts', 
        price: 1,
        description: '',
        tag: '',
        image: ''
      });
      const countAfterAdd = Product.getAll().length;
      const result = Product.delete(added.id);
      expect(result).toBe(true);
      expect(Product.getAll().length).toBe(countAfterAdd - 1);
    });

    it('trả về false khi id không tồn tại', () => {
      const result = Product.delete(99999);
      expect(result).toBe(false);
    });
  });
});
