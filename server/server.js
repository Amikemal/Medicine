import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import { protect } from './middleware/authMiddleware.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

dotenv.config();

const index = express();
const PORT = process.env.PORT || 5000;

index.set('view engine', 'ejs');
index.set(bodyParser.urlencoded({extended:true}));
index.use(bodyParser.urlencoded({extended:true}))
index.use(bodyParser.json());
index.use(express.json());
index.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));

index.use('/User', authRoutes);

index.get("/",(req,res)=>{
    res.send("hello world")
})

// Get all medicines/pharmacies
index.get('/search/all', async (req, res) => {
  try {
    const results = await mongoose.connection.db
      .collection('Pharmacys')
      .find({})
      .toArray();
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
index.get('/users',async (req,res)=>{
  try{
    const results = await mongoose.connection.db
      .collection('users')
      .find({})
      .toArray();
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
})
// ...existing code for other routes...

connectDB().then(() => {
  index.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
});

index.get("/search/:team", async (req, res) => {
  try {
    const { team } = req.params;
    if (!team || team.trim() === "") {
      return res.status(400).json({ error: "Search query cannot be empty" });
    }
    const results = await mongoose.connection.db
      .collection("Pharmacys")
      .find({
        $or: [
          { name: { $regex: team, $options: "i" } },
          { Medicine: { $regex: team, $options: "i" } },
          { Generic: { $regex: team, $options: "i" } },
          { place: { $regex: team, $options: "i" } }
        ]
      })
      .toArray();
    if (results.length === 0) {
      return res.status(404).json({ message: "No matching results found" });
    }
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create product (pharmacy) - only for logged-in users
index.post("/create", protect, async (req, res) => {
  try {
    let data = req.body;
    if (Array.isArray(data)) {
      data = data[0];
    }
    const { name, Medicine, Generic, place, image_url, contact, price } = data;
    if (!name || !Medicine || !Generic || !place || !image_url || !contact || !price) {
      return res.status(400).json({
        error: "All fields (name, Medicine, Generic, place, image_url, contact, price) are required",
      });
    }
    // Store owner
    const newPharmacy = {
      name,
      Medicine,
      Generic,
      place,
      image_url: image_url,
      contact,
      price,
      owner: req.user._id,
    };
    const results = await mongoose.connection.db
      .collection("Pharmacys")
      .insertOne(newPharmacy);
    res.status(201).json({
      message: "Pharmacy added successfully",
      insertedId: results.insertedId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

index.put("/update/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let updateData = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid ID format" });
    }


// Create uploads folder if it doesn't exist
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Configure multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });


    
    if (Array.isArray(updateData)) {
      updateData = updateData[0];
    }

    const result = await mongoose.connection.db
      .collection("Pharmacys")
      .updateOne(
        { _id: new mongoose.Types.ObjectId(id) },
        { $set: updateData }
      );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Pharmacy not found" });
    }

    res.json({
      message: "Pharmacy updated successfully",
      modifiedCount: result.modifiedCount
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir); 
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname); 
  }
})
const upload = multer({ storage });

index.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    const extraData = req.body;

    const result = await mongoose.connection.db
      .collection('Pharmacys')
      .insertOne({
        filename: file.filename,
        filepath: `/uploads/${file.filename}`, 
        mimetype: file.mimetype,
        size: file.size,
        uploadedAt: new Date(),
        ...extraData 
      });

    res.status(201).json({
      message: 'File uploaded successfully',
      fileId: result.insertedId,
      fileUrl: `http://localhost:5000/uploads/${file.filename}` // you can use this on frontend
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'File upload failed' });
  }
});



// Delete product (pharmacy) - only owner can delete
index.delete("/delete/:id", protect, async (req, res) => {
  try {
    const { id } = req.params;
    const pharmacy = await mongoose.connection.db
      .collection("Pharmacys")
      .findOne({ _id: new mongoose.Types.ObjectId(id) });
    if (!pharmacy) {
      return res.status(404).json({ message: "Pharmacy not found" });
    }
    // allow admins to delete any entry
    if (req.user.role !== 'admin' && String(pharmacy.owner) !== String(req.user._id)) {
      return res.status(403).json({ message: "You can only delete your own product" });
    }
    const result = await mongoose.connection.db
      .collection("Pharmacys")
      .deleteOne({ _id: new mongoose.Types.ObjectId(id) });
    res.json({ message: "Pharmacy deleted successfully", result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
index.use('/uploads', express.static('uploads'));


connectDB()
