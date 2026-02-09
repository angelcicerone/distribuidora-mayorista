const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// Crear directorios si no existen
const dataDir = path.join(__dirname, 'data');
const uploadsDir = path.join(__dirname, 'uploads');
const productosFile = path.join(dataDir, 'productos.json');

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

// Inicializar archivo de productos si no existe
if (!fs.existsSync(productosFile)) {
    const productosIniciales = [
        { id: 1, name: 'Cajón Brahma Lata 473ml x24', category: 'Cervezas', pricePack: 28500, priceUnit: 1190, emoji: '🍺', images: [] },
        { id: 2, name: 'Pack Coca Cola 2.25L x6', category: 'Gaseosas', pricePack: 15600, priceUnit: 2600, emoji: '🥤', images: [] },
        { id: 3, name: 'Vino Trumpeter Malbec 750ml', category: 'Vinos', pricePack: 8900, priceUnit: 8900, emoji: '🍷', images: [] },
        { id: 4, name: 'Red Bull Lata 250ml x24', category: 'Energizantes', pricePack: 42000, priceUnit: 1750, emoji: '⚡', images: [] },
        { id: 5, name: 'Cerveza Quilmes Lata 473ml x24', category: 'Cervezas', pricePack: 26800, priceUnit: 1120, emoji: '🍺', images: [] },
        { id: 6, name: 'Fernet Branca 750ml', category: 'Bebidas', pricePack: 12500, priceUnit: 12500, emoji: '🍹', images: [] },
        { id: 7, name: 'Sprite 2.25L x6', category: 'Gaseosas', pricePack: 14800, priceUnit: 2470, emoji: '🥤', images: [] },
        { id: 8, name: 'Aceite Cocinero 900ml x12', category: 'Almacén', pricePack: 18900, priceUnit: 1575, emoji: '🧋', images: [] },
        { id: 9, name: 'Monster Energy 473ml x24', category: 'Energizantes', pricePack: 38500, priceUnit: 1605, emoji: '⚡', images: [] },
        { id: 10, name: 'Cerveza Stella Artois 473ml x24', category: 'Cervezas', pricePack: 32500, priceUnit: 1355, emoji: '🍺', images: [] },
        { id: 11, name: 'Champaña Mumm 750ml', category: 'Vinos', pricePack: 15800, priceUnit: 15800, emoji: '🍷', images: [] },
        { id: 12, name: 'Jugo Baggio Naranja 1L x12', category: 'Gaseosas', pricePack: 16200, priceUnit: 1350, emoji: '🥤', images: [] }
    ];
    fs.writeFileSync(productosFile, JSON.stringify(productosIniciales, null, 2));
}

// Configurar Multer para subir imágenes
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB máximo
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|gif|webp/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Solo se permiten imágenes (jpeg, jpg, png, gif, webp)'));
        }
    }
});

// ========== RUTAS API ==========

// Obtener todos los productos
app.get('/api/productos', (req, res) => {
    try {
        const productos = JSON.parse(fs.readFileSync(productosFile, 'utf8'));
        res.json(productos);
    } catch (error) {
        res.status(500).json({ error: 'Error al leer productos' });
    }
});

// Agregar o editar producto
app.post('/api/productos', upload.array('images', 10), (req, res) => {
    try {
        const productos = JSON.parse(fs.readFileSync(productosFile, 'utf8'));
        
        const { editId, name, category, pricePack, priceUnit, emoji } = req.body;
        
        // Procesar imágenes subidas
        const imagePaths = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];
        
        if (editId) {
            // Editar producto existente
            const index = productos.findIndex(p => p.id == editId);
            if (index !== -1) {
                productos[index] = {
                    ...productos[index],
                    name,
                    category,
                    pricePack: parseFloat(pricePack),
                    priceUnit: parseFloat(priceUnit),
                    emoji: emoji || productos[index].emoji
                };
                
                // Solo actualizar imágenes si se subieron nuevas
                if (imagePaths.length > 0) {
                    // Eliminar imágenes antiguas
                    if (productos[index].images) {
                        productos[index].images.forEach(imgPath => {
                            const fullPath = path.join(__dirname, 'public', imgPath);
                            if (fs.existsSync(fullPath)) {
                                fs.unlinkSync(fullPath);
                            }
                        });
                    }
                    productos[index].images = imagePaths;
                }
            }
        } else {
            // Agregar nuevo producto
            const newProduct = {
                id: Date.now(),
                name,
                category,
                pricePack: parseFloat(pricePack),
                priceUnit: parseFloat(priceUnit),
                emoji: emoji || '📦',
                images: imagePaths
            };
            productos.push(newProduct);
        }
        
        fs.writeFileSync(productosFile, JSON.stringify(productos, null, 2));
        res.json({ success: true, productos });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al guardar producto' });
    }
});

// Eliminar producto
app.delete('/api/productos/:id', (req, res) => {
    try {
        const productos = JSON.parse(fs.readFileSync(productosFile, 'utf8'));
        const id = parseInt(req.params.id);
        
        const producto = productos.find(p => p.id === id);
        
        // Eliminar imágenes del producto
        if (producto && producto.images) {
            producto.images.forEach(imgPath => {
                const fullPath = path.join(__dirname, 'public', imgPath);
                if (fs.existsSync(fullPath)) {
                    fs.unlinkSync(fullPath);
                }
            });
        }
        
        const filtered = productos.filter(p => p.id !== id);
        fs.writeFileSync(productosFile, JSON.stringify(filtered, null, 2));
        
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar producto' });
    }
});

// Servir el HTML principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
