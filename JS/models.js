class User {
    constructor(name, email, password) {
        this.name = name;
        this.email = email;
        this.password = password;
    }
}

class Product {
    constructor(id, title, price, description, image, category) {
        this.id = id;
        this.title = title;
        this.price = price;
        this.description = description;
        this.image = image;
        this.category = category;
    }
}

class CartItem {
    constructor(product, quantity = 1) {
        this.product = product; 
        this.quantity = quantity;
    }
}

class Cart {
    constructor() {
        this.items = [];
        this.load();
    }

    load() {
        const saved = JSON.parse(localStorage.getItem("cart")) || [];
        this.items = saved.map(item => {
            const p = item.product;
            const productObj = new Product(p.id, p.title, p.price, p.description, p.image, p.category);
            return new CartItem(productObj, item.quantity);
        });
    }

    save() {
        localStorage.setItem("cart", JSON.stringify(this.items));
        if (typeof updateHeader === "function") updateHeader();
    }

    add(product, quantity = 1) {
        const existing = this.items.find(item => item.product.id === product.id);
        if (existing) {
            existing.quantity += quantity;
        } else {
            this.items.push(new CartItem(product, quantity));
        }
        this.save();
    }

    remove(id) {
        this.items = this.items.filter(item => item.product.id !== id);
        this.save();
    }

    total() {
        return this.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    }
}