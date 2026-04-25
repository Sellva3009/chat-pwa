import axios from "axios";

const cloudName = import.meta.env.VITE_CLOULDINARY_CLOUD_NAME;
const uploadPreset = import.meta.env.VITE_CLOULDINARY_UPLOAD_PRESET;

const uploadToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);

    const res = await axios.post(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, formData);
    
    return res.data.secure_url;
}

export default uploadToCloudinary;