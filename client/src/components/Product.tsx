import { useEffect } from "react";
import type { ProductResponse } from "../types/product.types.js";
import { useProductStore } from "../store/productstore.js";

const Product = () => {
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
        console.log(result);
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
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-6 p-6">
        {product.map((item) => (
          <div
            key={item._id}
            className="max-w-4xl bg-white border border-gray-900 rounded-xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            {/* <div className="mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                Product
              </span>
            </div> */}

            <h2 className="text-lg font-bold text-gray-800 mb-2">
              {item.name}
            </h2>

            <p className="text-2xl font-extrabold text-green-600 mb-3">
              ₹{item.price}
            </p>

            <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
              {item.description}
            </p>

            <button className="mt-5 w-full bg-gray-900 text-white py-2.5 rounded-lg font-medium hover:bg-blue-600 transition-colors duration-200">
              View Product
            </button>
          </div>
        ))}
      </div>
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
  );
};

export default Product;
