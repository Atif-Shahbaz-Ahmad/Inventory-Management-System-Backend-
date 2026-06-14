const multer = require('multer');

// ========== MULTER CONFIGURATION ==========
const storage = multer.diskStorage({ // Import multer library
  destination: function (req, file, cb) { // Folder where images will be stored
    cb(null, 'uploads/'); // No error (null), save file in 'uploads' folder
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname); // Rename file
  }
});

const upload = multer({ storage: storage });
// 1st 'storage' is multer's option name, 2nd 'storage' is the variable we created above

module.exports = upload;