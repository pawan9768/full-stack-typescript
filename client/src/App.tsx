import { useEffect } from "react";
import Counter from "./components/Counter";
import AllProduct from "./components/AllProduct";
import { useTheme } from "./store/themeStore";
import { Routes, Route, Link } from "react-router-dom";
import Create from "./components/Create";

const navlinks = [
  { id: 1, name: "Counter" },
  { id: 2, name: "Products" },
  { id: 3, name: "Create" },
];
function App() {
  const { theme, toggleTheme } = useTheme();
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      <div className="w-full flex items-center justify-between px-8 py-4 bg-(--bg-secondary) shadow-md">
        {/* Theme Toggle */}
        <div>
          <button
            className="px-4 py-2 rounded-xl bg-amber-50 text-black border border-amber-400 font-semibold hover:bg-amber-100 transition-all duration-300"
            onClick={toggleTheme}
          >
            {theme === "light" ? "🌙 Dark Mode" : "🔆 Light Mode"}
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-8">
          {navlinks.map((item) => (
            <Link
              key={item.id}
              to={`/${item.name.toLowerCase()}`}
              className="text-base font-semibold text-(--text-secondary) 
              relative transition-colors duration-300 hover:text-blue-500
              after:content-[''] after:absolute after:left-0 after:-bottom-1 
              after:w-0 after:h-0.5 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
      {/* <Counter />
      <AllProduct /> */}
      <Routes>
        <Route path="/create" element={<Create />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/products" element={<AllProduct />} />
      </Routes>
    </>
  );
}

export default App;
