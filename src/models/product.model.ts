import mongoose from "mongoose";
interface Product{
    name:string;
    price:number;
    description:string;
    image:string;
}
const productSchema = new mongoose.Schema<Product>({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    description:{
         type:String,
        required:true
    },
    image:{
         type:String,
        required:true
    },
},{
    timestamps:true
})

const productModel = mongoose.model<Product>('product',productSchema);

export default productModel;
