import express, { Request, Response } from "express";
import mongoose from "mongoose";
import productModel from "./models/product.model.js";
import cors from "cors";
import { FilterProduct } from "./Interfaces/interface.js";
const app = express();

app.use(
  cors({
    origin: "*",
  }),
);

app.use(express.json());
const url = "mongodb://localhost:27017/typePractice";
async function connectDb(url: string): Promise<void> {
  try {
    await mongoose.connect(url);
    console.log("Database Connected!!");
  } catch (error) {
    console.log(error);
  }
}
const port: number = 5000;
app.get("/check", (req: Request, res: Response) => {
  return res.json({
    message: "All good",
    success: true,
  });
});
app.post("/posts", async (req: Request, res: Response) => {
  try {
    const { name, price, description, image } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      price < 0 ||
      typeof description !== "string" ||
      !description.trim() ||
      typeof image !== "string" ||
      !image.trim()
    ) {
      res.status(400).json({
        message: "Invalid or missing fields",
        success: false,
      });
      return;
    }

    const newProduct = await productModel.create({
      name,
      price,
      description,
      image,
    });

    return res.status(201).json({
      message: "New Product created!!",
      success: true,
      newProduct,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      Err: error,
      message: "error found while creating post",
    });
  }
});

app.post("/posts/bulk", async (req: Request, res: Response) => {
  try {
    const product = req.body;

    if (!Array.isArray(product) || product.length === 0) {
      res.status(400).json({
        message: "Not an array",
        success: false,
      });
    }

    const newProducts = await productModel.insertMany(product);
    return res.status(201).json({
      success: true,
      message: "Products created successfully",
      count: newProducts.length,
      data: newProducts,
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({
      message: "Error",
      success: false,
    });
    return;
  }
});

//all products
app.get("/posts", async (req: Request, res: Response) => {
  try {
    // const allProducts = await productModel.find({});
    // An empty object{} means there are no filtering conditions. It returns all products.

    // const products = await productModel.find({
    //   name: "Wireless Mouse",
    // });
    //it returns products whose name exactly matches "Wireless Mouse"
    // here for find Mouse || mouse are different

    // To solve this problem, we use regular expressions (Regex).

    // const { name } = req.query;

    // This is a basic demonstration. We will improve it below because search can be undefined,
    // an array or an invalid value.
    // const searchProduct = await productModel.find({
    //   name: {
    //     $regex: name,
    //     $options: "i",
    //   },
    // });

    // If the user provides a search value, add a search condition. Otherwise, keep the object(filter) empty.

    const { search } = req.query;
    // console.log(search)

    const filter: FilterProduct = {};

    //searching using only single field
    if (typeof search === "string" && search.trim()) {
      const searchValue = search.trim();

      filter.$or = [
        {
          name: {
            $regex: searchValue,
            $options: "i",
          },
        },
        {
          description: {
            $regex: searchValue,
            $options: "i",
          },
        },
      ];

      // Returns matching products.

      // The concept is called dynamic query building.
      // construct database conditions based on the parameters provided by the client.

      // Searching multiple fields using $or
    }

    // GET /posts?page=1&limit=10 Pagination

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));

    // 3. Calculate skip
    const skip = (page - 1) * limit;

    // 4. Get total matching products
    const totalProducts = await productModel.countDocuments(filter);

    // Check whether matching products exist
    if (totalProducts === 0) {
      return res.status(404).json({
        message:
          typeof search === "string" && search.trim()
            ? `No products found matching "${search.trim()}".`
            : "No products available.",
        success: false,
        products: [],
      });
    }

    // 5. Fetch paginated products
    const products = await productModel
      .find(filter)
      .skip(skip)
      .limit(limit);

    // 6. Calculate total pages
    const totalPages = Math.ceil(totalProducts / limit);

    // return res.status(200).json({
    //   success: true,
    //   message: "Products fetched successfully",

    // });

    //   console.log(typeof searchFilter)
    // console.log("Route called!");
    // console.log("Full URL:", req.originalUrl);
    // console.log("Query:", req.query);
    // console.log("Name:", req.query.search);

    return res.status(200).json({
      message:
        typeof search === "string" && search.trim()
          ? "Matching products fetched successfully."
          : "Products fetched successfully.",
      success: true,

      // searchFilter,

      pagination: {
        currentPage: page,
        limit,
        totalProducts,
        totalPages,
      },

      products,
    });

  } catch (error: unknown) {
    console.log(error);

    return res.status(500).json({
      message: "Error while getting data",
      success: false,
    });
  }
});


//fetch single products
app.get("/posts/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id !== "string" || !id) {
      res.status(404).json({
        message: "Invalid id",
        success: false,
      });
    }

    const specificProduct = await productModel.findById(id);
    return res.status(200).json({
      message: "Here is your product",
      success: true,
      specificProduct,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Internal error while getting specific product",
      success: false,
      Err: error,
    });
  }
});

//update specific product
app.patch("/posts/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, price, description, image } = req.body;
    if (typeof id !== "string" || !id) {
      res.status(404).json({
        message: "Invalid id",
        success: false,
      });
      return;
    }

    const updatedProduct = await productModel.findByIdAndUpdate(
      id,
      { name, price, description, image },
      { returnDocument: "after" },
    );
    return res.status(200).json({
      message: "Product updated",
      success: true,
      updatedProduct,
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({
      message: "Internal server error",
      success: false,
    });
  }
});

//serach api
// app.get("/posts", async (req: Request, res: Response) => {
//   try {
//     const name = req.query.name;
//     console.log("Route called!");
//     console.log("Full URL:", req.originalUrl);
//     console.log("Query:", req.query);
//     console.log("Name:", req.query.name);
//     return res.status(200).json({
//       message: name,
//     });
//   } catch (error) {
//     console.log(error);
//     return res.status(400).json({
//       message: "Internal server error",
//       success: false,
//     });
//   }
// });

//delete product api
app.delete("/posts/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await productModel.findByIdAndDelete(id);
    return res.status(200).json({
      message: "product deleted!!",
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({
      message: "error while deletimg single product",
      success: false,
    });
  }
});

app.listen(port, (): void => {
  connectDb(url);
  console.log(`Server is running on ${port}`);
});
