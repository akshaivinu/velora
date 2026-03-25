import Product from "../models/product.model.js";

export const getAllProducts = async (req, res) => {
  try {
    const { minPrice, maxPrice, page, limit } = req.query;

    if(maxPrice && minPrice) {
        const products = await Product.aggregate([
        {
          $match: {
            price: { $lte: Number(maxPrice), $gte: Number(minPrice)},
          },
        },
      ]);
      return res.status(200).json({
        message: "Products retrieved successfully",
        products: products
      })
    }

    if(page && limit) {
        const products = await Product.find().skip((page - 1) * 10).limit(limit);
        return res.status(200).json({
            message: "Products retrieved successfully",
            products: products
        })
    }

    if(maxPrice) {
        const products = await Product.aggregate([
        {
          $match: {
            price: { $lte: Number(maxPrice) },
          },
        },
      ]);
      return res.status(200).json({
        message: "Products retrieved successfully",
        products: products
      })
    }

    if (minPrice) {
      const products = await Product.aggregate([
        {
          $match: {
            price: { $gte: Number(minPrice) },
          },
        },
      ]);
      return res.status(200).json({
        message: "Products retrieved successfully",
        products: products
      })
    }

    const products = await Product.find();

    return res.status(200).json({
      message: "Product retrieved successfully",
      products: products,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, image, price, stock } = req.body;

    if (!name || !description || !image || !price || !stock) {
      return res.status(400).json({
        message: "All fields required",
      });
    }

    const product = {
      name,
      description,
      image,
      price,
      stock,
    };

    const newProduct = await Product.create(product);

    return res.status(201).json({
      message: "Product created successfully",
      product: newProduct,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, description, image, price, stock } = req.body;

    if (!name || !description || !image || !price || !stock) {
      return res.status(400).json({
        message: "All fields required",
      });
    }

    const product = {
      name,
      description,
      image,
      price,
      stock,
    };

    const updateProduct = await Product.findByIdAndUpdate(id, product, {
      new: true,
    });

    if (!updateProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json({
      message: "Product updated successfully",
      product: updateProduct,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        message: "product not found",
      });
    }

    return res.status(200).json({
      message: "product deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};
