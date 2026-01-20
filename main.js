// Câu 1: Khai báo constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2: Khởi tạo mảng products
const products = [
    new Product(1, 'Chuột Gaming', 25, 10, 'Accessories', true),
    new Product(2, 'Bàn phím cơ', 45, 5, 'Accessories', true),
    new Product(3, 'Màn hình 24 inch', 150, 0, 'Electronics', false),
    new Product(4, 'Tai nghe không dây', 35, 15, 'Accessories', false),
    new Product(5, 'Laptop Dell', 800, 2, 'Electronics', true)
];

console.log("--- Danh sách sản phẩm ---");
console.log(products);

// Câu 3: Tạo mảng mới chỉ chứa name và price
const nameAndPrice = products.map(product => {
    return { name: product.name, price: product.price };
});
console.log("\n--- Câu 3 ---");
console.log(nameAndPrice);

// Câu 4: Lọc các sản phẩm còn hàng
const inStockProducts = products.filter(product => product.quantity > 0);
console.log("\n--- Câu 4 ---");
console.log(inStockProducts);

// Câu 5: Kiểm tra xem có ít nhất một sản phẩm có giá trên 30 hay không
const hasExpensiveProduct = products.some(product => product.price > 30);
console.log("\n--- Câu 5 ---");
console.log(hasExpensiveProduct);

// Câu 6: Kiểm tra xem tất cả sản phẩm thuộc danh mục "Accessories" có đang được bán hay không
const accessories = products.filter(p => p.category === 'Accessories');
const allAccessoriesAvailable = accessories.every(p => p.isAvailable === true);
console.log("\n--- Câu 6 ---");
console.log(allAccessoriesAvailable);

// Câu 7: Tính tổng giá trị kho hàng
const totalStockValue = products.reduce((total, product) => {
    return total + (product.price * product.quantity);
}, 0);
console.log("\n--- Câu 7 ---");
console.log(totalStockValue);

// Câu 8: Dùng for...of duyệt mảng products và in ra
console.log("\n--- Câu 8 ---");
for (const product of products) {
    console.log(`${product.name} - ${product.category} - ${product.isAvailable ? 'True' : 'False'}`);
}

// Câu 9: Dùng for...in để in ra tên thuộc tính và giá trị tương ứng
console.log("\n--- Câu 9 ---");
const firstProduct = products[0];
for (const key in firstProduct) {
    console.log(`${key}: ${firstProduct[key]}`);
}

// Câu 10: Lấy danh sách tên các sản phẩm đang bán và còn hàng
const activeProductNames = products
    .filter(p => p.isAvailable === true && p.quantity > 0)
    .map(p => p.name);
console.log("\n--- Câu 10 ---");
console.log(activeProductNames);