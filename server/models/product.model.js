import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    price: {
      type: Number,
      min: 0,
    },
    stock: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true },
);

const Product = mongoose.model('Product', productSchema);

export default Product
