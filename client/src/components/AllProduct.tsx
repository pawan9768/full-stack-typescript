import { useEffect, useState } from "react";
import type { ProductResponse, Product } from "../types/product.types.js";
import { useProductStore } from "../store/productstore.js";
import { LoaderCircle } from "lucide-react";

const Product = () => {
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");
  const [searchedProducts, setSearchedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const setProduct = useProductStore((state) => state.setProduct);
  const product = useProductStore((state) => state.products);

  const pagination = useProductStore((state) => state.pagination);
  const setPagination = useProductStore((state) => state.setPagination);
  useEffect(() => {
    const getProducts = async () => {
      try {
        const params = new URLSearchParams({
          page: String(pagination.currentPage),
          limit: String(pagination.limit),
        });
        // console.log(params)
        const url = `http://localhost:5000/posts?${params.toString()}`;
        const res = await fetch(url);

        const result: ProductResponse = await res.json();
        // console.log(result);
        setProduct(result.products);

        setPagination({
          currentPage: result.pagination.currentPage,
          limit: result.pagination.limit,
          totalPages: result.pagination.totalPages,
          totalProducts: result.pagination.totalProducts,
        });
      } catch (error: unknown) {
        console.log(error);
      }
    };
    getProducts();
  }, [pagination.currentPage, pagination.limit, setProduct, setPagination]);

  // useEffect(() => {
  //   if (searchOpen) {
  //     const timer = setTimeout(() => {
  //       setSearchOpen(false);
  //     }, 3000);
  //     return () => clearTimeout(timer);
  //   }
  // }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen || !search.trim()) {
      setSearchedProducts([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const fetchSearch = await fetch(
          `http://localhost:5000/posts?search=${encodeURIComponent(search)}`,
        );
        if (!fetchSearch.ok) {
          throw new Error("Failed to fetch data");
        }
        const data = await fetchSearch.json();
        console.log(data);
        setSearchedProducts(data.products);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);
  return (
    <>
      <div className="w-full flex items-center justify-center mt-4 p-4 mb-2">
        {searchOpen ? (
          <>
            <input
              type="search"
              name="search"
              id="search"
              className="p-3 border border-(--border-primary) hover:border-2 rounded-xl"
              placeholder="search product"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </>
        ) : (
          <>
            <span
              className="text-3xl"
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              🔎
            </span>
          </>
        )}
      </div>

      {searchOpen && search.trim() !== "" ? (
        <>
          {loading ? (
            <div className="w-full flex items-center justify-center">
              <LoaderCircle className="w-15 h-15 animate-spin text-blue-500  " />
              <p className="text-center p-6 block text-2xl font-bold">Searching products...</p>
            </div>
          ) : searchedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-6 p-6">
              {searchedProducts.map((item) => (
                <div
                  key={item._id}
                  className="max-w-4xl bg-(--bg-secondary) border border-(--border-primary) rounded-xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <h2 className="text-lg font-bold text-(--text-secondary) mb-2">
                    {item.name}
                  </h2>

                  <p className="text-2xl font-extrabold text-green-600 mb-3">
                    ₹{item.price}
                  </p>

                  <p className="text-sm text-(--text-secondary) font-semibold leading-relaxed line-clamp-3">
                    {item.description}
                  </p>

                  <button className="mt-5 w-full bg-gray-900 text-white py-2.5 rounded-lg font-medium hover:bg-blue-600 transition-colors duration-200">
                    View Product
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center p-6 text-6xl font-bold">No Products found.</p>
          )}
        </>
      ) : (
        <>
          {/* Normal products */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-6 p-6">
            {product.map((item) => (
              <div
                key={item._id}
                className="max-w-4xl bg-(--bg-secondary) border border-(--border-primary) rounded-xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <h2 className="text-lg font-bold text-(--text-secondary) mb-2">
                  {item.name}
                </h2>

                <p className="text-2xl font-extrabold text-green-600 mb-3">
                  ₹{item.price}
                </p>

                <p className="text-sm text-(--text-secondary) font-semibold leading-relaxed line-clamp-3">
                  {item.description}
                </p>

                <button className="mt-5 w-full bg-gray-900 text-white py-2.5 rounded-lg font-medium hover:bg-blue-600 transition-colors duration-200">
                  View Product
                </button>
              </div>
            ))}
          </div>

          {/* Normal pagination */}
          <div className="flex justify-center items-center gap-4 py-6">
            <button
              disabled={pagination.currentPage === 1}
              onClick={() =>
                setPagination({
                  ...pagination,
                  currentPage: pagination.currentPage - 1,
                })
              }
              className="px-4 py-2 bg-gray-900 text-white rounded disabled:opacity-40"
            >
              Previous
            </button>

            <span className="font-semibold">
              Page {pagination.currentPage} of {pagination.totalPages}
            </span>

            <button
              disabled={pagination.currentPage === pagination.totalPages}
              onClick={() =>
                setPagination({
                  ...pagination,
                  currentPage: pagination.currentPage + 1,
                })
              }
              className="px-4 py-2 bg-gray-900 text-white rounded disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}
      {/* <div className="flex justify-center items-center gap-4 py-6">
        <button
          disabled={pagination.currentPage === 1}
          onClick={() =>
            setPagination({
              ...pagination,
              currentPage: pagination.currentPage - 1,
            })
          }
          className="px-4 py-2 bg-gray-900 text-white rounded disabled:opacity-40"
        >
          Previous
        </button>

        <span className="font-semibold">
          Page {pagination.currentPage} of {pagination.totalPages}
        </span>

        <button
          disabled={pagination.currentPage === pagination.totalPages}
          onClick={() =>
            setPagination({
              ...pagination,
              currentPage: pagination.currentPage + 1,
            })
          }
          className="px-4 py-2 bg-gray-900 text-white rounded disabled:opacity-40"
        >
          Next
        </button>
      </div> */}
    </>
  );
};

export default Product;
