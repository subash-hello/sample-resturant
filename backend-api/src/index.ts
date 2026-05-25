import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_royal_spice_key';

// Middleware
app.use(cors({
  origin: [
    'http://localhost:3000',  // Next.js frontend
    'http://localhost:5173',  // Vite admin panel
    'http://127.0.0.1:3000',
    'http://127.0.0.1:5173',
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    mode: dbConnected ? 'database' : 'mock',
    timestamp: new Date().toISOString(),
  });
});


/* --- DATABASE SCHEMAS --- */

// User Schema (Admin)
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});
const User = mongoose.model('User', userSchema);

// Page Schema
const pageSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true },
});
const Page = mongoose.model('Page', pageSchema);

// Menu Item Schema
const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String }, // URL
});
const MenuItem = mongoose.model('MenuItem', menuItemSchema);

// Reservation Schema
const reservationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  date: { type: String, required: true },
  guests: { type: Number, required: true },
  message: { type: String },
  createdAt: { type: Date, default: Date.now },
});
const Reservation = mongoose.model('Reservation', reservationSchema);

let mockReservations: any[] = [];


/* --- AUTH MIDDLEWARE --- */

export interface AuthRequest extends Request {
  user?: any;
}

const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction): any => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Access denied. No token provided.' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (ex) {
    res.status(400).json({ error: 'Invalid token.' });
  }
};


/* --- DATABASE CONNECTION & FALLBACK --- */

let dbConnected = false;
let mockUsers = [
  { _id: 'mock_admin_1', email: 'admin@royalspice.com', password: '' } // Password will be compared via bcrypt, but we'll bypass in mock mode
];
let mockPages = [
  { 
    slug: 'home', 
    content: JSON.stringify({
      "ROOT":{ "type":{ "resolvedName":"Hero" }, "isCanvas":true, "props":{ "background":"linear-gradient(to bottom right, #0F0F0F, #1E1E1E)" }, "displayName":"Hero", "custom":{}, "hidden":false, "nodes":["node_text1","node_text2","node_btn1"], "linkedNodes":{} },
      "node_text1":{ "type":{ "resolvedName":"Text" }, "isCanvas":false, "props":{ "text":"Royal Spice (Mock Mode)", "fontSize":"64", "color":"#D4AF37", "textAlign":"center" }, "displayName":"Text", "custom":{}, "hidden":false, "nodes":[], "linkedNodes":{}, "parent":"ROOT" },
      "node_text2":{ "type":{ "resolvedName":"Text" }, "isCanvas":false, "props":{ "text":"Experience the pinnacle of fine dining (Serving from memory).", "fontSize":"20", "color":"#F8F1E7", "textAlign":"center" }, "displayName":"Text", "custom":{}, "hidden":false, "nodes":[], "linkedNodes":{}, "parent":"ROOT" },
      "node_btn1":{ "type":{ "resolvedName":"Button" }, "isCanvas":false, "props":{ "text":"View Menu Below", "bgColor":"#6A0D25", "textColor":"#ffffff", "padding":12 }, "displayName":"Button", "custom":{}, "hidden":false, "nodes":[], "linkedNodes":{}, "parent":"ROOT" }
    })
  }
];
let mockMenuItems = [
  // Starters
  { _id: 'mock_1',  name: 'Crispy Calamari',         description: 'Golden-fried calamari rings served with zesty lemon aioli and house marinara sauce.',                              price: 18.00,  category: 'Starters',     image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_2',  name: 'Lobster Bisque',           description: 'Velvety lobster bisque with a swirl of cream, fresh chives, and crusty sourdough on the side.',                  price: 24.00,  category: 'Starters',     image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_3',  name: 'Burrata Salad',            description: 'Fresh Italian burrata on heirloom tomatoes, garden basil, and a reduction of 12-year aged balsamic.',             price: 21.00,  category: 'Starters',     image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_4',  name: 'Seared Scallops',          description: 'Pan-seared king scallops on cauliflower purée with crispy pancetta and micro herb salad.',                        price: 28.00,  category: 'Starters',     image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_5',  name: 'Foie Gras Torchon',        description: 'Silky duck foie gras with fig compote, toasted brioche, and a drizzle of aged port reduction.',                   price: 36.00,  category: 'Starters',     image: 'https://images.unsplash.com/photo-1484980972926-edee96e0960d?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_6',  name: 'Beef Tartare',             description: 'Hand-cut prime beef tartare with capers, shallots, Dijon mustard, and a quail egg yolk.',                        price: 26.00,  category: 'Starters',     image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80' },

  // Main Course
  { _id: 'mock_7',  name: 'Truffle Pasta',            description: 'Handmade pappardelle tossed in rich truffle butter with shaved Parmigiano-Reggiano and fresh herbs.',             price: 35.00,  category: 'Main Course',  image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_8',  name: 'Wagyu Striploin',          description: 'A5 Japanese Wagyu striploin perfectly seared to medium-rare, served with garlic mash and asparagus.',             price: 120.00, category: 'Main Course',  image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_9',  name: 'Pan-Seared Salmon',        description: 'Atlantic salmon fillet with lemon-caper beurre blanc, wilted spinach, and roasted cherry tomatoes.',             price: 42.00,  category: 'Main Course',  image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_10', name: 'Herb-Crusted Lamb Rack',   description: 'Rosemary and thyme crusted rack of lamb with natural jus, roasted root vegetables, and mint gremolata.',         price: 68.00,  category: 'Main Course',  image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_11', name: 'Duck Confit',              description: 'Slow-cooked duck leg confit with cherry sauce, lentil ragout, and crispy duck skin.',                            price: 48.00,  category: 'Main Course',  image: 'https://images.unsplash.com/photo-1606728035253-49e8a23146de?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_12', name: 'Whole Grilled Seabass',   description: 'Mediterranean seabass grilled whole with olives, capers, lemon, and a drizzle of extra virgin olive oil.',        price: 54.00,  category: 'Main Course',  image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_13', name: 'Lobster Thermidor',        description: 'Classic French lobster thermidor with gruyère crust, cognac cream sauce, and saffron rice.',                     price: 95.00,  category: 'Main Course',  image: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_14', name: 'Mushroom Risotto',         description: 'Creamy Arborio risotto with wild porcini, cremini and shiitake mushrooms, finished with black truffle oil.',      price: 32.00,  category: 'Main Course',  image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_15', name: 'Filet Mignon',             description: '8oz prime beef tenderloin with peppercorn sauce, pommes dauphinoise, and haricots verts.',                        price: 78.00,  category: 'Main Course',  image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80' },

  // Desserts
  { _id: 'mock_16', name: 'Crème Brûlée',            description: 'Classic French vanilla custard with a perfectly caramelized sugar crust and seasonal fresh berries.',            price: 18.00,  category: 'Desserts',     image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_17', name: 'Chocolate Fondant',        description: 'Warm dark chocolate lava cake with a molten centre, served with Madagascar vanilla bean ice cream.',             price: 22.00,  category: 'Desserts',     image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_18', name: 'Gold Tiramisu',            description: 'Traditional tiramisu layered with mascarpone and espresso-soaked ladyfingers, dusted with edible 24k gold.',     price: 28.00,  category: 'Desserts',     image: 'https://images.unsplash.com/photo-1551024506-0cb9a1c5040e?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_19', name: 'Mango Panna Cotta',        description: 'Silky Italian panna cotta with a vibrant mango coulis, toasted coconut, and passion fruit seeds.',               price: 16.00,  category: 'Desserts',     image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_20', name: 'Tarte Tatin',              description: 'Upside-down caramelized apple tart in buttery puff pastry, served warm with crème fraîche.',                    price: 20.00,  category: 'Desserts',     image: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_21', name: 'Soufflé au Chocolat',     description: 'Light and airy dark chocolate soufflé, order at the start of your meal. Served with Chantilly cream.',           price: 24.00,  category: 'Desserts',     image: 'https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=600&q=80' },

  // Drinks
  { _id: 'mock_22', name: 'Royal Signature Cocktail', description: 'Aged rum, fresh passionfruit, ginger beer, and garden mint — our most celebrated house signature.',              price: 16.00,  category: 'Drinks',       image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_23', name: 'Vintage Red Wine',         description: 'Premium Bordeaux and Barolo selections hand-picked by our sommelier and paired perfectly for your meal.',         price: 45.00,  category: 'Drinks',       image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_24', name: 'Champagne Rosé',           description: 'Chilled Veuve Clicquot Rosé, ideal for celebrations, with notes of red fruit and brioche.',                      price: 32.00,  category: 'Drinks',       image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_25', name: 'Aged Whisky Flight',       description: 'A curated trio of 18-year single malts from Scotland, Ireland, and Japan with tasting notes.',                   price: 55.00,  category: 'Drinks',       image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_26', name: 'Spiced Chai Latte',        description: 'House-blended premium Darjeeling tea with warm spices, steamed oat milk, and honey.',                            price: 8.00,   category: 'Drinks',       image: 'https://images.unsplash.com/photo-1561043433-aaf687c4cf04?auto=format&fit=crop&w=600&q=80' },

  // Chef's Specials
  { _id: 'mock_27', name: 'Royal Tasting Menu',       description: '7-course chef\'s tasting journey featuring the finest seasonal ingredients. Wine pairing available.',             price: 185.00, category: 'Specials',     image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_28', name: 'Black Truffle Pizza',      description: 'Thin-crust artisan pizza with black truffle shavings, fior di latte, prosciutto di Parma, and rocket.',         price: 38.00,  category: 'Specials',     image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_29', name: 'Whole Roasted Chicken',    description: 'Free-range organic chicken roasted with lemon, garlic, thyme, and served with seasonal vegetables.',             price: 46.00,  category: 'Specials',     image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c7?auto=format&fit=crop&w=600&q=80' },
  { _id: 'mock_30', name: 'Surf & Turf Royale',       description: 'Half Maine lobster tail and 6oz Wagyu filet, served with truffle butter and sautéed seasonal greens.',          price: 145.00, category: 'Specials',     image: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=600&q=80' },
];

/* --- AUTH API ROUTES --- */

// Register Admin
app.post('/api/auth/register', async (req: Request, res: Response): Promise<any> => {
  try {
    const { email, password } = req.body;
    
    if (dbConnected) {
      let user = await User.findOne({ email });
      if (user) return res.status(400).json({ error: 'User already exists' });
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      user = new User({ email, password: hashedPassword });
      await user.save();
      const token = jwt.sign({ _id: user._id }, JWT_SECRET, { expiresIn: '7d' });
      return res.json({ token });
    } else {
      // Mock Mode
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const newUser = { _id: `mock_${Date.now()}`, email, password: hashedPassword };
      mockUsers.push(newUser);
      const token = jwt.sign({ _id: newUser._id }, JWT_SECRET, { expiresIn: '7d' });
      return res.json({ token, message: 'Saved to mock storage (DB Disconnected)' });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Login Admin
app.post('/api/auth/login', async (req: Request, res: Response): Promise<any> => {
  try {
    const { email, password } = req.body;
    
    if (dbConnected) {
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ error: 'Invalid email or password' });
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) return res.status(400).json({ error: 'Invalid email or password' });
      const token = jwt.sign({ _id: user._id }, JWT_SECRET, { expiresIn: '7d' });
      return res.json({ token });
    } else {
      // Mock Mode login
      const user = mockUsers.find(u => u.email === email);
      if (!user) {
        // Fallback for default admin in mock mode
        if (email === 'admin@royalspice.com' && password === 'admin123') {
           const token = jwt.sign({ _id: 'mock_admin' }, JWT_SECRET, { expiresIn: '7d' });
           return res.json({ token, mock: true });
        }
        return res.status(400).json({ error: 'Invalid email or password (Mock Mode)' });
      }
      // If we have a hashed password in mock storage
      if (user.password) {
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(400).json({ error: 'Invalid email or password' });
      }
      const token = jwt.sign({ _id: user._id }, JWT_SECRET, { expiresIn: '7d' });
      return res.json({ token, mock: true });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});


/* --- PAGE BUILDER API ROUTES --- */

app.post('/api/pages', authMiddleware, async (req: Request, res: Response): Promise<any> => {
  try {
    const { slug, content } = req.body;
    if (!slug || !content) return res.status(400).json({ error: 'Slug and content are required' });

    if (dbConnected) {
      const page = await Page.findOneAndUpdate({ slug }, { content }, { new: true, upsert: true });
      res.json({ message: 'Page saved successfully', page });
    } else {
      const index = mockPages.findIndex(p => p.slug === slug);
      if (index > -1) mockPages[index].content = content;
      else mockPages.push({ slug, content });
      res.json({ message: 'Page saved to mock storage', slug });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/pages/:slug', async (req: Request, res: Response): Promise<any> => {
  try {
    const { slug } = req.params;
    if (dbConnected) {
      const page = await Page.findOne({ slug });
      if (!page) return res.status(404).json({ error: 'Page not found' });
      res.json(page);
    } else {
      const page = mockPages.find(p => p.slug === slug);
      if (!page) return res.status(404).json({ error: 'Page not found in mock storage' });
      res.json(page);
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});


/* --- MENU MANAGER API ROUTES --- */

app.get('/api/menu', async (req: Request, res: Response): Promise<any> => {
  try {
    if (dbConnected) {
      const menuItems = await MenuItem.find();
      res.json(menuItems);
    } else {
      res.json(mockMenuItems);
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/menu', authMiddleware, async (req: Request, res: Response): Promise<any> => {
  try {
    const { name, description, price, category, image } = req.body;
    if (dbConnected) {
      const newItem = new MenuItem({ name, description, price, category, image });
      await newItem.save();
      res.json(newItem);
    } else {
      const newItem = { _id: `mock_${Date.now()}`, name, description, price, category, image };
      mockMenuItems.push(newItem);
      res.json(newItem);
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/menu/:id', authMiddleware, async (req: Request, res: Response): Promise<any> => {
  try {
    const { name, description, price, category, image } = req.body;
    if (dbConnected) {
      const updatedItem = await MenuItem.findByIdAndUpdate(
        req.params.id,
        { name, description, price, category, image },
        { new: true }
      );
      res.json(updatedItem);
    } else {
      const index = mockMenuItems.findIndex(item => item._id === req.params.id);
      if (index > -1) {
        mockMenuItems[index] = { ...mockMenuItems[index], name, description, price, category, image };
        res.json(mockMenuItems[index]);
      } else {
        res.status(404).json({ error: 'Item not found in mock storage' });
      }
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/menu/:id', authMiddleware, async (req: Request, res: Response): Promise<any> => {
  try {
    if (dbConnected) {
      await MenuItem.findByIdAndDelete(req.params.id);
      res.json({ message: 'Item deleted' });
    } else {
      mockMenuItems = mockMenuItems.filter(item => item._id !== req.params.id);
      res.json({ message: 'Item deleted from mock storage' });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/reservations', async (req: Request, res: Response): Promise<any> => {
  try {
    const { name, email, date, guests, message } = req.body;
    if (!name || !email || !date || !guests) {
      return res.status(400).json({ error: 'Name, email, date, and guests are required.' });
    }

    if (dbConnected) {
      const reservation = new Reservation({ name, email, date, guests, message });
      await reservation.save();
      return res.json({ message: 'Reservation request received.' });
    }

    mockReservations.push({ _id: `mock_${Date.now()}`, name, email, date, guests, message, createdAt: new Date() });
    return res.json({ message: 'Reservation request received (mock mode).' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/reservations', authMiddleware, async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    if (dbConnected) {
      const reservations = await Reservation.find().sort({ createdAt: -1 });
      return res.json(reservations);
    }

    return res.json(mockReservations);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});


/* --- DATABASE SEEDING --- */

const seedDatabase = async () => {
  if (!dbConnected) return;
  try {
    const adminExists = await User.findOne({ email: 'admin@royalspice.com' });
    if (!adminExists) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);
      await new User({ email: 'admin@royalspice.com', password: hashedPassword }).save();
      console.log('Seeded default admin user: admin@royalspice.com / admin123');
    }

    const menuExists = await MenuItem.findOne();
    if (!menuExists) {
      await MenuItem.insertMany([
        // Starters
        { name: 'Crispy Calamari', description: 'Golden-fried calamari rings with lemon aioli and marinara sauce.', price: 18.00, category: 'Starters', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80' },
        { name: 'Lobster Bisque', description: 'Velvety lobster bisque with a swirl of cream, fresh chives, and crusty sourdough.', price: 24.00, category: 'Starters', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80' },
        { name: 'Burrata Salad', description: 'Fresh Italian burrata on heirloom tomatoes, basil, and aged balsamic reduction.', price: 21.00, category: 'Starters', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80' },
        // Main Course
        { name: 'Truffle Pasta', description: 'Handmade pappardelle in rich truffle butter with shaved Parmigiano-Reggiano.', price: 35.00, category: 'Main Course', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80' },
        { name: 'Wagyu Striploin', description: 'A5 Japanese Wagyu perfectly seared with garlic mash and asparagus.', price: 120.00, category: 'Main Course', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80' },
        { name: 'Pan-Seared Salmon', description: 'Atlantic salmon with lemon-caper beurre blanc, wilted spinach, and cherry tomatoes.', price: 42.00, category: 'Main Course', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80' },
        { name: 'Herb-Crusted Lamb Rack', description: 'Rosemary-herb rack of lamb with jus, roasted root vegetables, and mint gremolata.', price: 68.00, category: 'Main Course', image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=600&q=80' },
        // Desserts
        { name: 'Crème Brûlée', description: 'Classic French vanilla custard with caramelized sugar crust and fresh seasonal berries.', price: 18.00, category: 'Desserts', image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?auto=format&fit=crop&w=600&q=80' },
        { name: 'Chocolate Fondant', description: 'Warm dark chocolate lava cake with molten centre and Madagascar vanilla ice cream.', price: 22.00, category: 'Desserts', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80' },
        { name: 'Gold Tiramisu', description: 'Traditional tiramisu layered with mascarpone and espresso, dusted with edible 24k gold.', price: 28.00, category: 'Desserts', image: 'https://images.unsplash.com/photo-1551024506-0cb9a1c5040e?auto=format&fit=crop&w=600&q=80' },
        // Drinks
        { name: 'Royal Signature Cocktail', description: 'Aged rum, fresh passionfruit, ginger beer, and fresh mint — our house signature.', price: 16.00, category: 'Drinks', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80' },
        { name: 'Vintage Red Wine', description: 'Premium Bordeaux and Barolo selections, sommelier-paired for your meal.', price: 45.00, category: 'Drinks', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80' },
      ]);
      console.log('Seeded 12 rich menu items.');
    }

    const pageExists = await Page.findOne({ slug: 'home' });
    if (!pageExists) {
      const defaultJsonTemplate = JSON.stringify({
        "ROOT":{ "type":{ "resolvedName":"Hero" }, "isCanvas":true, "props":{ "background":"linear-gradient(to bottom right, #0F0F0F, #1E1E1E)" }, "displayName":"Hero", "custom":{}, "hidden":false, "nodes":["node_text1","node_text2","node_btn1"], "linkedNodes":{} },
        "node_text1":{ "type":{ "resolvedName":"Text" }, "isCanvas":false, "props":{ "text":"Royal Spice Restaurant", "fontSize":"64", "color":"#D4AF37", "textAlign":"center" }, "displayName":"Text", "custom":{}, "hidden":false, "nodes":[], "linkedNodes":{}, "parent":"ROOT" },
        "node_text2":{ "type":{ "resolvedName":"Text" }, "isCanvas":false, "props":{ "text":"Experience the pinnacle of fine dining and exquisite taste.", "fontSize":"20", "color":"#F8F1E7", "textAlign":"center" }, "displayName":"Text", "custom":{}, "hidden":false, "nodes":[], "linkedNodes":{}, "parent":"ROOT" },
        "node_btn1":{ "type":{ "resolvedName":"Button" }, "isCanvas":false, "props":{ "text":"View Menu Below", "bgColor":"#6A0D25", "textColor":"#ffffff", "padding":12 }, "displayName":"Button", "custom":{}, "hidden":false, "nodes":[], "linkedNodes":{}, "parent":"ROOT" }
      });
      await new Page({ slug: 'home', content: defaultJsonTemplate }).save();
      console.log('Seeded default attractive homepage layout.');
    }
  } catch (err) {
    console.error('Seeding error:', err);
  }
};


/* --- INIT --- */

const connectWithRetry = async (retriesLeft = 5): Promise<void> => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/royal-spice';
  console.log(`Connecting to MongoDB... (Retries left: ${retriesLeft})`);
  try {
    await mongoose.connect(mongoURI, { serverSelectionTimeoutMS: 8000 });
    dbConnected = true;
    console.log('✅ MongoDB Connected!');
    await seedDatabase();
  } catch (err: any) {
    console.error(`MongoDB Connection Failed: ${err.message}`);
    if (retriesLeft > 0) {
      console.log('Retrying in 5 seconds...');
      await new Promise(res => setTimeout(res, 5000));
      return connectWithRetry(retriesLeft - 1);
    }
    console.warn('⚠️  Running in mock mode — data will not be persisted.');
  }
};

// Start HTTP server immediately, connect DB in background
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`Admin Dashboard: http://localhost:5173`);
  console.log(`Public Website:  http://localhost:3000\n`);
  connectWithRetry();
});
