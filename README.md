
# React Props Practice 🚀

এই প্রজেক্টে আমি React-এর **props** নিয়ে বিভিন্ন প্র্যাকটিস করেছি। প্রতিটি problem আমাকে নতুন concept শিখিয়েছে।  

---

## 🔹 Problem 1: Greeting with Default Props

 function Greeting({ name = "Guest" }) {
  return <h2>Hello, {name}!</h2>;
}


- যদি name না পাঠানো হয়, fallback হবে "Guest"।

🔹 Problem 2: Conditional Rendering
function Status({ isOnline }) {
  return <h1>{isOnline ? "User is online" : "User is offline"}</h1>;
}


- Boolean prop দিয়ে conditionally render করা যায়।

🔹 Problem 3: TodoList with Arrays
function TodoList({ todos }) {
  return <ul>{todos.map(todo => <li key={todo}>{todo}</li>)}</ul>;
}


- Array props ব্যবহার করে list render করা যায়।
- প্রতিটি child-এর জন্য unique key দরকার।

🔹 Problem 4: Button with Functions
function Button({ label, onClick }) {
  return <button onClick={onClick}>{label}</button>;
}


- Function props দিয়ে event handle করা যায়।

🔹 Problem 5: UserCard with Object Props
function UserCard({ user }) {
  const { name, age, location } = user;
  return <p>{name} | {age} | {location}</p>;
}


- Object props destructure করে ব্যবহার করা যায়।

🔹 Problem 6: UserList with Array of Objects
function UserList({ users }) {
  return (
    <div>
      {users.map((user, index) => (
        <UserCard key={index} user={user} />
      ))}
    </div>
  );
}


- Array of objects props দিয়ে multiple component render করা যায়।

🔹 Problem 7: Prop Drilling + Default Props
function ProductCard({ name, price, stock }) {
  return <Details name={name} price={price} stock={stock} />;
}

function Details({ name, price, stock }) {
  return (
    <>
      <p>{name}</p>
      <p>{price}</p>
      <StockInfo stock={stock} />
    </>
  );
}

function StockInfo({ stock = "Out of Stock" }) {
  return <p>Stock: {stock}</p>;
}


- Props এক কম্পোনেন্ট থেকে অন্য কম্পোনেন্টে পাঠানো যায় (prop drilling)।
- Default props fallback দেয়।

🔹 Problem 8: Card with Children
function Card({ children }) {
  return <div style={{ border: "2px solid green" }}>{children}</div>;
}


- <Card>...</Card> এর ভেতরের কন্টেন্ট children হিসেবে যায়।

🔹 Problem 9: PropTypes Validation
import PropTypes from "prop-types";

function Product({ name, price, stock }) {
  return (
    <>
      <p>{name}</p>
      <p>{price}</p>
      <p>{stock}</p>
    </>
  );
}

Product.propTypes = {
  name: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  stock: PropTypes.string,
};

Product.defaultProps = {
  stock: "Out of Stock",
};


- PropTypes দিয়ে props-এর টাইপ validate করা যায়।
- Default props fallback দেয়।

🎯 Summary
এই প্র্যাকটিস থেকে আমি শিখেছি:
- Props কিভাবে কাজ করে
- Default props দিয়ে fallback value
- Prop drilling এর মাধ্যমে nested কম্পোনেন্টে data পাঠানো
- Children props দিয়ে flexible content
- PropTypes দিয়ে type validation
👉 Props-এর সব core concept কভার হয়ে গেছে। এখন পরের ধাপ হলো state management আর Context API শেখা।

---
https://miro.medium.com/1*4bxAkSA4oHcSAeAzzcJPHA.png


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
