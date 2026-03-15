var products = [
    {
        id: 1,
        name: "Gift flowers",
        category: "flower gifts",
        price: 100.00,
        description: "Bó hoa hồng đỏ tuyệt đẹp.",
        icon: "fa-leaf",
        image: "prod1.gif",
        tag: "Mới"
    },
    {
        id: 2,
        name: "Holiday Special",
        category: "hollidays gifts",
        price: 150.00,
        description: "Gói quà Tết đặc biệt sang trọng.",
        icon: "fa-gift",
        image: "prod2.gif",
        tag: ""
    },
    {
        id: 3,
        name: "Rose Bouquet",
        category: "specials",
        price: 80.00,
        description: "Hoa hồng tươi cao cấp nhập khẩu.",
        icon: "fa-star",
        image: "thumb1.gif",
        tag: "Giảm giá"
    }
];

class Product {
    static getAll() {
        return products;
    }

    static add(product) {
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        product.id = newId;
        
        // Assign default icon based on category for aesthetics
        switch(product.category) {
            case 'accesories': product.icon = 'fa-ring'; break;
            case 'flower gifts': product.icon = 'fa-leaf'; break;
            case 'specials': product.icon = 'fa-star'; break;
            case 'hollidays gifts': product.icon = 'fa-gift'; break;
            default: product.icon = 'fa-box';
        }
        
        products.push(product);
        return product;
    }

    static update(id, updatedData) {
        const index = products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            // Merge updated data
            products[index] = { ...products[index], ...updatedData };
            
            // Reassign icon if category changed
            switch(products[index].category) {
                case 'accesories': products[index].icon = 'fa-ring'; break;
                case 'flower gifts': products[index].icon = 'fa-leaf'; break;
                case 'specials': products[index].icon = 'fa-star'; break;
                case 'hollidays gifts': products[index].icon = 'fa-gift'; break;
            }
            return products[index];
        }
        return null;
    }

    static delete(id) {
        const index = products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            products.splice(index, 1);
            return true;
        }
        return false;
    }
}

module.exports = Product;
