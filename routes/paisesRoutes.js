import express from 'express';
// Importamos los controladores y servicios necesarios
import { 
    cargarPaisesController, 
    renderDashboardController, 
    renderLandingController,
    crearPaisController,
    eliminarPaisController,
    actualizarPaisController
} from '../controllers/paisesControllers.js';
import { obtenerPaisPorId } from '../services/paisServices.js'; // Importamos servicio para editar

const router = express.Router();

// =======================================================
// 1. VISTAS (Lo que se ve en el navegador)
// =======================================================

// La Landing Page
// Ruta final: /api/partials/landing
router.get('/partials/landing', renderLandingController);

// El Dashboard Principal
// Ruta final: /api/partials/dashboard
router.get('/partials/dashboard', renderDashboardController);

// El Formulario para Agregar País (FALTABA ESTA RUTA CLAVE)
// Ruta final: /api/agregar
router.get('/agregar', (req, res) => {
    res.render('partials/agregar', { title: 'Agregar País', error: null, datos: {} });
});

// El Formulario para Editar
// Ruta final: /api/partials/editar/:id
router.get('/partials/editar/:id', async (req, res) => {
    try {
        const pais = await obtenerPaisPorId(req.params.id);
        res.render('partials/editar', { title: 'Editar País', pais });
    } catch (error) {
        res.status(404).send('País no encontrado');
    }
});

// =======================================================
// 2. FUNCIONES (Lo que hacen los botones)
// =======================================================

// Botón "Recargar API"
// Ruta final: /api/cargar-paises
router.get('/cargar-paises', cargarPaisesController);

// Botón "Guardar" del formulario (POST)
// Ruta final: /api/crear
router.post('/crear', crearPaisController);

// Botón "Eliminar" (DELETE)
// Ruta final: /api/eliminar/:id
router.delete('/eliminar/:id', eliminarPaisController);

// Botón "Actualizar" (PUT)
// Ruta final: /api/actualizar/:id
router.put('/actualizar/:id', actualizarPaisController);

export default router;