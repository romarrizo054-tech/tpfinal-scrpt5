
import express from 'express';
import expressLayouts from 'express-ejs-layouts';
import path from 'path';
import methodOverride from 'method-override';
import { fileURLToPath } from 'url';
import {connectDB} from './config/db.js';
import paisesRoutes from'./routes/paisesRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// Configuración EJS
app.set('view engine', 'ejs');


app.use(express.static(path.join(__dirname, 'public')));

// Express layouts
app.use(expressLayouts);
app.set('layout', 'partials/layout/layout.ejs');

app.use('/api/views', express.static(path.join(__dirname, 'views/partials')));

// Conectar a MongoDB
connectDB();

// Ruta principal
app.get('/', (req, res) => {
    res.redirect('/api/partials/landing');
});

// Rutas de la API
app.use('/api', paisesRoutes);

// Manejo de errores 404
app.use((req, res) => {
    res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(` Servidor corriendo en http://localhost:${PORT}`);
    console.log(` Landing: http://localhost:${PORT}/api/partials/landing`);
    console.log(` Dashboard: http://localhost:${PORT}/api/partials/dashboard`);
    console.log(`  Cargar países: http://localhost:${PORT}/api/cargar-paises`);
});