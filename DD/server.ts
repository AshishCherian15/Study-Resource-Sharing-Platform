import express from 'express';
import cors from 'cors';
import path from 'path';
import multer from 'multer';
import fs from 'fs';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { createServer as createViteServer } from 'vite';

const PORT = 3000;
const JWT_SECRET = 'supersecret_study_platform_key_replace_me';

const app = express();
app.use(cors());
app.use(express.json());

// Set up simplistic data store to fulfill "Database" requirement locally using files
const DB_DIR = path.join(process.cwd(), 'data');
const UPLOADS_DIR = path.join(process.cwd(), 'uploads');
const USERS_FILE = path.join(DB_DIR, 'users.json');
const RESOURCES_FILE = path.join(DB_DIR, 'resources.json');

[DB_DIR, UPLOADS_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Seed Initial Files
if (!fs.existsSync(USERS_FILE)) {
  const adminPassword = bcrypt.hashSync('admin', 10);
  const initialUsers = [
    {
      id: '1',
      name: 'System Admin',
      email: 'admin@example.com',
      department: 'Administration',
      password: adminPassword,
      role: 'admin'
    }
  ];
  fs.writeFileSync(USERS_FILE, JSON.stringify(initialUsers, null, 2));
}

if (!fs.existsSync(RESOURCES_FILE)) {
  const initialResources = [
    {
      id: '101',
      title: 'Data Structures and Algorithms Summary',
      subject: 'Computer Science',
      description: 'A comprehensive summary of common data structures and algorithms, perfect for interview prep.',
      fileType: 'link',
      fileUrl: 'https://en.wikipedia.org/wiki/Data_structure',
      uploadedBy: {
        id: '1',
        name: 'System Admin'
      },
      uploadDate: new Date().toISOString()
    },
    {
      id: '102',
      title: 'Calculus I Formula Sheet',
      subject: 'Mathematics',
      description: 'A quick reference guide for derivatives, integrals, and limits.',
      fileType: 'link',
      fileUrl: 'https://en.wikipedia.org/wiki/Calculus',
      uploadedBy: {
        id: '1',
        name: 'System Admin'
      },
      uploadDate: new Date().toISOString()
    },
    {
      id: '103',
      title: 'Introduction to Machine Learning',
      subject: 'Artificial Intelligence',
      description: 'Notes from the introductory ML course, covering regression, classification, and basic neural networks.',
      fileType: 'link',
      fileUrl: 'https://en.wikipedia.org/wiki/Machine_learning',
      uploadedBy: {
        id: '1',
        name: 'System Admin'
      },
      uploadDate: new Date().toISOString()
    }
  ];
  fs.writeFileSync(RESOURCES_FILE, JSON.stringify(initialResources, null, 2));
}

const getUsers = () => JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'));
const saveUsers = (users: any) => fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
const getResources = () => JSON.parse(fs.readFileSync(RESOURCES_FILE, 'utf-8'));
const saveResources = (resources: any) => fs.writeFileSync(RESOURCES_FILE, JSON.stringify(resources, null, 2));

app.use('/uploads', express.static(UPLOADS_DIR));

const upload = multer({ dest: UPLOADS_DIR });

// Middleware for auth
const authenticate = (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

const requireAdmin = (req: any, res: any, next: any) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  next();
};

app.post('/api/auth/register', async (req, res) => {
  const { name, email, department, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });
  
  const users = getUsers();
  if (users.find((u: any) => u.email === email)) {
    return res.status(400).json({ error: 'User already exists' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);
  const isFirstUser = users.length === 0;
  // Make first user admin for convenience
  const role = isFirstUser ? 'admin' : 'student';

  const newUser = { id: Date.now().toString(), name, email, department, password: hashedPassword, role };
  saveUsers([...users, newUser]);

  res.json({ message: 'User created' });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const users = getUsers();
  const user = users.find((u: any) => u.email === email);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  const token = jwt.sign({ id: user.id, name: user.name, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: '1d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role, department: user.department } });
});

app.get('/api/auth/me', authenticate, (req: any, res) => {
  const users = getUsers();
  const user = users.find((u: any) => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, department: user.department } });
});

app.get('/api/resources', (req, res) => {
  res.json(getResources());
});

app.post('/api/resources', authenticate, upload.single('file'), (req: any, res) => {
  const { title, subject, description, link } = req.body;
  if (!title || !subject) return res.status(400).json({ error: 'Missing title or subject' });

  let fileUrl = link || '';
  let fileType = link ? 'link' : 'note';

  if (req.file) {
    // Keep original extension
    const ext = path.extname(req.file.originalname) || '';
    const newPath = req.file.path + ext;
    fs.renameSync(req.file.path, newPath);
    fileUrl = `/uploads/${req.file.filename}${ext}`;
    fileType = ext.toLowerCase().includes('pdf') ? 'pdf' : 'file';
  }

  const newResource = {
    id: Date.now().toString(),
    title,
    subject,
    description,
    fileType,
    fileUrl,
    uploadedBy: {
      id: req.user.id,
      name: req.user.name,
    },
    uploadDate: new Date().toISOString()
  };

  const resources = getResources();
  saveResources([...resources, newResource]);
  res.status(201).json(newResource);
});

app.delete('/api/resources/:id', authenticate, requireAdmin, (req, res) => {
  const resources = getResources();
  const filtered = resources.filter((r: any) => r.id !== req.params.id);
  saveResources(filtered);
  res.json({ message: 'Resource removed' });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
