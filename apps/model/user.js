var users = [
    {
        id: 1,
        name: "Quản Trị Viên",
        email: "admin@brave.com",
        password: "admin",
        role: "admin"
    },
    {
        id: 2,
        name: "Khách Hàng",
        email: "customer@brave.com",
        password: "customer",
        role: "customer"
    }
];

class User {
    static findByEmail(email) {
        return users.find(u => u.email === email);
    }

    static authenticate(email, password) {
        var user = this.findByEmail(email);
        if (user && user.password === password) {
            return user;
        }
        return null;
    }

    static getAll() {
        return users;
    }
}

module.exports = User;
