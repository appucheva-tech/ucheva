const multer = require('multer')

const storage = multer.diskStorage({
    destination: (req, file , cb)=>{
const path = require("path");
// console.log(path)
cb(null, path.join(process.cwd(), "assets"));    },

   filename: (req, file , cb)=>{
        const ext = file.mimetype.split('/')[1]

    const fileName = `IMG-${Date.now()}_${Math.floor(Math.random() * 1e10)}.${ext}`
        cb(null, fileName)
    }
});

const fileFilter = (req, file, cb)=>{
    // console.log('mimetype:', file.mimetype, 'originalname:', file.originalname);

    if(file.mimetype.startsWith('image/')){
        cb(null, true)
    } else{
        cb(new Error('Invalid image format, only images allowed'))
    }
}

const limits = {
    fileSize: 1024 * 1024 * 7
}

const upload = multer({
    storage,
    fileFilter,
    limits
})

module.exports = upload;
    
