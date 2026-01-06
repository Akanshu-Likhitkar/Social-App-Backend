const  ImageKit = require("imagekit");

let imagekit = null;
if (process.env.IMAGEKIT_PUBLIC_KEY && process.env.IMAGEKIT_PRIVATE_KEY && process.env.IMAGEKIT_URL_ENDPOINT) {
    imagekit = new ImageKit({
        publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
        privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
        urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
    });
} else {
    console.warn('ImageKit not configured — uploads will return placeholder URL');
}

async function uploadfile(file , filename){
    if (!imagekit) {
        // Fallback: return an external placeholder image for development
        return { url: 'https://via.placeholder.com/600x400' };
    }

    const response = await imagekit.upload({
        file : file,
        fileName : filename,
        folder: "Social-App-Posts"
    });

    return response;    

}

module.exports = {
    uploadfile
}