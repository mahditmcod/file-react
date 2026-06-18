import { useState } from "react";
import "./App.css";

const productsData = [
  {
    id: 1,
    name: "گوشی سامسونگ",
    category: "موبایل",
    price: 25000000,
  },
  {
    id: 2,
    name: "لپ تاپ ایسوس",
    category: "لپ تاپ",
    price: 45000000,
  },
  {
    id: 3,
    name: "هدفون بی سیم",
    category: "هدفون",
    price: 2500000,
  },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("همه");

  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
          cart.map((item) =>
              item.id === product.id
                  ? { ...item, qty: item.qty + 1 }
                  : item
          )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const filteredProducts = productsData.filter((product) => {
    const searchMatch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

    const categoryMatch =
        category === "همه" ||
        product.category === category;

    return searchMatch && categoryMatch;
  });

  const totalItems = cart.reduce(
      (sum, item) => sum + item.qty,
      0
  );

  return (
      <div>
        <header className="header">
          <h1>فروشگاه اینترنتی</h1>
          <div className="cart-counter">
            🛒 {totalItems}
          </div>
        </header>

        <div className="filter-box">
          <input
              type="text"
              placeholder="جستجو..."
              value={search}
              onChange={(e) =>
                  setSearch(e.target.value)
              }
          />

          <select
              value={category}
              onChange={(e) =>
                  setCategory(e.target.value)
              }
          >
            <option>همه</option>
            <option>موبایل</option>
            <option>لپ تاپ</option>
            <option>هدفون</option>
          </select>
        </div>

        <div className="container">
          <div className="products">
            {filteredProducts.map((product) => (
                <div className="card" key={product.id}>
                  <h3>{product.name}</h3>
                  <p>
                    {product.price.toLocaleString()}
                    تومان
                  </p>

                  <button
                      onClick={() =>
                          addToCart(product)
                      }
                  >
                    افزودن به سبد
                  </button>
                </div>
            ))}
          </div>

          <div className="cart">
            <h2>سبد خرید</h2>

            {cart.length === 0 && (
                <p>سبد خرید خالی است</p>
            )}

            {cart.map((item) => (
                <div
                    key={item.id}
                    className="cart-item"
                >
                  <div>
                    {item.name} × {item.qty}
                  </div>

                  <button
                      onClick={() =>
                          removeFromCart(item.id)
                      }
                  >
                    حذف
                  </button>
                </div>
            ))}
          </div>
        </div>
      </div>
  );
}
