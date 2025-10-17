import { productData } from "../../components/productData";
import api from "../axios";
import toast from "react-hot-toast";

export const uploadimage = async (file) => {
    const formData = new FormData();
    formData.append("image",file)
    
try {
    const response = await api.post(`/upload`, formData, {
        headers: {
            "content-type" : "multipart/form-data",
        },
});
return response.data
    
} catch (error) {
    console.log("Error uploding img",error);
        toast.error("خطا در بارگزاری تصویر ⚠️" )
}
};

export const createProduct = async (productData) => {

    const formData = new FormData();
    for (const key in productData) {
        formData.append(key, productData[key]);
    }

    const response = await api.post("/products", formData, {
        headers: {
            "content-type" : "multipart/form-data",
        },
    });

    return response.data;

}