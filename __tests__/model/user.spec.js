const User = require('../../apps/model/user');

describe('Model User', () => {
  describe('findByEmail', () => {
    it('tìm thấy user khi email đúng', () => {
      const user = User.findByEmail('admin@brave.com');
      expect(user).not.toBeNull();
      expect(user.email).toBe('admin@brave.com');
      expect(user.role).toBe('admin');
    });

    it('trả về undefined khi email không tồn tại', () => {
      const user = User.findByEmail('khongton@test.com');
      expect(user).toBeUndefined();
    });
  });

  describe('authenticate', () => {
    it('trả về user khi email và password đúng', () => {
      const user = User.authenticate('admin@brave.com', 'admin');
      expect(user).not.toBeNull();
      expect(user.name).toBe('Quản Trị Viên');
      expect(user.role).toBe('admin');
    });

    it('trả về null khi password sai', () => {
      const user = User.authenticate('admin@brave.com', 'sai mat khau');
      expect(user).toBeNull();
    });

    it('trả về null khi email không tồn tại', () => {
      const user = User.authenticate('notexist@test.com', 'admin');
      expect(user).toBeNull();
    });

    it('customer đăng nhập đúng trả về user role customer', () => {
      const user = User.authenticate('customer@brave.com', 'customer');
      expect(user).not.toBeNull();
      expect(user.role).toBe('customer');
    });
  });

  describe('getAll', () => {
    it('trả về mảng user', () => {
      const list = User.getAll();
      expect(Array.isArray(list)).toBe(true);
      expect(list.length).toBeGreaterThanOrEqual(2);
    });
  });
});
