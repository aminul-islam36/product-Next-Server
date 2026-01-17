import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

/* ------------------ In-memory DB ------------------ */
let products = [
  {
    name: "PC Builder - Custom Part Picker and Compatibility Checker Tool",
    image: "https://i.ibb.co/8L5WqdzW/download-19.jpg",
    description:
      "HP Pavilion Gaming Desktop, AMD Radeon RX 5500, AMD Ryzen 3 5300G Processor, 8 GB RAM, 512 GB SSD, Windows 11 Home, 9 USB Ports, Keyboard and Mouse Combo, Pre-Built PC Tower (TG01-2022, 2022)",
    price: 554,
    id: 1768574096800,
  },
  {
    name: "STGAubron Gaming PC Computer",
    image: "https://i.ibb.co/Q3vVxZtD/download-20.jpg",
    description:
      "This Gaming PC Desktop is well-suited for a variety of tasks including gaming, study, business, photo and video editing, streaming, day trading, crypto trading and so on This high-performance Gaming Computer Desktop is capable of running a wide range of popular PC games for pc gamer, including Fortnite, Call of Duty Warzone, Escape from Tarkov, GTA V, World of Warcraft, LOL, Valorant, Apex Legends, Roblox, Overwatch, CSGO, Battlefield V, Minecraft, Elden Ring, Rocket League, The Division 2, and Hogwarts Legacy with 60+ FPS PC Gaming System: This gaming computer desktop is loaded with AMD Ryzen 5 5500 3.6GHz up to 4.2GHz 6-Cores 12-Threads | 32GB DDR4 Memory | 1TB Solid State Drive | Genuine Windows 11 Home 64-bit Gaming Desktop Connectivity: This gaming pc comes with RGB Fan x 6 | 1x RJ-45 | 1x Serial | Wi-Fi 6 & Bluetooth 5.2 | NVIDIA GeForce RTX 3050 6G GDDR6 Video Card | 1x HDMI | 1x DisplayPort | 1x DVI Gaming Computer Special Feature: This gaming pc equips with RGB Gaming Mouse & Keyboard | 1 Year parts & labor | Free lifetime tech support",
    price: 544,
    id: 1768574129655,
  },
  {
    name: "Trendsonic TS-H81M-H DDR3 Intel 4th Gen M-ATX Motherboard",
    image: "https://i.ibb.co/N2fgxcTr/download-21.jpg",
    description:
      "Trendsonic TS-H81M-H DDR3 Intel 4th Gen M-ATX Motherboard Model Name: TS-H81M-H Platform: Supports Intel LGA1150 Chipset: Intel H81 Chipset CPU Supports: Supports Intel LGA1150 4th/5th generation processors FSB: 1333/1600MHz Memory: Dual Channel DDR3 1333/1600MHz (2 slots) Dimm: 2 x Memory Slots (Max. capacity of system memory 16GB) Onboard Graphics: Integrated Graphics Processor PCI / PCI-E Slots: 1 x PCI Express 3.0 x16 slot 1 x PCI Express x1 slot 2x SATA 2.0 (3GB/s) ports and 2x SATA 3.0 (6GB/s) ports, 1x M.2 slot support Nvme Integrated sound: Realtek ALC 6-channal HD Audio Codec onboard",
    price: 544,
    id: 1768579448404,
  },
];

/* ------------------ Routes ------------------ */

// Health check
app.get("/", (req, res) => {
  res.send("ProductNest API is running 🚀");
});

// GET all products
app.get("/products", (req, res) => {
  res.json(products);
});

// GET single product
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

// POST add product (protected logic optional)
app.post("/products", (req, res) => {
  const { name, price, description, image } = req.body;

  if (!name || !price || !description || !image) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newProduct = {
    ...req.body,
    id: Date.now(),
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
