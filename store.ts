// 1. Định nghĩa kiểu
interface Product {
    id: number;
    title: string;
    price: number;
}

type OrderStatus = "pending" | "shipping" | "done" | "cancelled";

interface Order {
    id: number;
    customer: string;
    status: OrderStatus;
}

type Result<T> =
    | { status: "success"; data: T }
    | { status: "error"; message: string };

// 2. Kiểm tra dữ liệu

function isProduct(value: unknown): value is Product {
    return (
        typeof value === "object" &&
        value !== null &&
        "id" in value &&
        typeof value.id === "number" &&
        "title" in value &&
        typeof value.title === "string" &&
        "price" in value &&
        typeof value.price === "number"
    );
}

class DataError extends Error {
    name = "DataError";
}

function parseProducts(json: string): Result<Product[]> {
    try {
        let data: unknown = JSON.parse(json);
        if (!Array.isArray(data)) {
            throw new DataError("Dữ liệu không phải mảng");
        }

        return { status: "success", data: data.filter(isProduct) };
    } catch (error) {
        const message =
            error instanceof DataError ? error.message : "JSON không hợp lệ";
        return { status: "error", message };
    }
}

function showResult(result: Result<Product[]>): string {
    return result.status === "success"
        ? `Có ${result.data.length} sản phẩm`
        : `Lỗi: ${result.message}`;
}

console.log(
    parseProducts(
        `[{"id":1,"title":"Áo","price":200000},{"id":2,"title":"Quần"}]`,
    ),
);

// console.log(parseProducts(`[null, 5]`));
// console.log(parseProducts(`{"id":1}`));
// console.log(parseProducts(`abc`));
// console.log(
//     showResult(
//         parseProducts(
//             `[{"id":1,"title":"Áo","price":200000},{"id":2,"title":"Quần","price":300000}]`,
//         ),
//     ),
// ); // Có 2 sản phẩm
// console.log(showResult(parseProducts(`{"id":1}`))); // Lỗi: Dữ liệu không phải mảng
// console.log(showResult(parseProducts(`[null, 5]`))); // Có 0 sản phẩm
// console.log(showResult(parseProducts(`abc`))); // Lỗi: JSON không hợp lệ
