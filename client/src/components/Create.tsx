const Create = () => {
    const handleForm = async(e) => {
        e.preventDefault();
        
    }
  return (
    <>
      <section className="min-h-screen bg-(--bg-primary) py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-xl mx-auto">
            <div className="bg-(--bg-secondary) border border-gray-300/30 rounded-2xl shadow-lg p-8">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-(--text-secondary)">
                  Create Product
                </h2>
                <p className="text-sm text-(--text-secondary) mt-2">
                  Fill in the details below to add a new product.
                </p>
              </div>

              <form className="flex flex-col gap-5" onSubmit={handleForm}>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-(--text-secondary)">
                    Product Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter product name"
                    className="input-field"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-(--text-secondary)">
                    Product Price
                  </label>
                  <input
                    type="number"
                    name="price"
                    placeholder="Enter product price"
                    className="input-field"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-(--text-secondary)">
                    Product Description
                  </label>
                  <textarea
                    name="description"
                    rows={4}
                    placeholder="Enter product description"
                    className="input-field resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-4 py-3 rounded-xl text-white font-semibold bg-blue-600 hover:bg-blue-700 transition-colors duration-300 shadow-md"
                >
                  Add Product
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Create;
