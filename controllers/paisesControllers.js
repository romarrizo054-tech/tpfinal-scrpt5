import { 
    cargarPaisesDesdeAPI, 
    obtenerTodosLosPaises, 
    obtenerPaisPorId,
    crearPais,
    actualizarPais,
    eliminarPais
} from '../services/paisServices.js';

import repositorio from '../repository/paisRepository.js';

function procesarDatosFormulario(body) {
    const datos = { ...body }; // Copiamos los datos

    // 1. Limpiar Fronteras (borders)
    if (typeof datos.borders === 'string') {
        datos.borders = datos.borders
            .split(',')                    // Cortar por comas
            .map(b => b.trim().toUpperCase()) // Quitar espacios y pasar a MAYÚSCULAS
            .filter(b => b.length > 0);    // Eliminar vacíos
    }

    // 2. Limpiar Capitales
    if (typeof datos.capital === 'string') {
        datos.capital = datos.capital
            .split(',')
            .map(c => c.trim())
            .filter(c => c.length > 0);
    }
    
    // 3. Convertir Gini a número (si viene vacío, poner null)
    if (datos.gini === '' || datos.gini === undefined) {
        datos.gini = null;
    }

    return datos;
}

// Cargar países desde API externa
// En controllers/paisesControllers.js



export async function cargarPaisesController(req, res) {
    try {
        console.log("1. Iniciando carga de países...");

        // PASO A: Borrar los datos viejos y rotos de Rocio
        await repositorio.eliminarMisPaises();
        console.log("2. Datos antiguos eliminados.");

        // PASO B: Traer los datos limpios de la API
        const paisesLimpios = await repositorio.obtenerDesdeApi();
        console.log("3. Datos obtenidos de API externa:", paisesLimpios.length);

        // PASO C: Guardar los nuevos
        await repositorio.insertarDesdeApi(paisesLimpios);
        console.log("4. Datos nuevos guardados exitosamente.");

        res.redirect('/api/partials/dashboard');
    } catch (error) {
        console.error("Error en carga:", error);
        res.status(500).send("Error al cargar países: " + error.message);
    }
}
// Obtener todos los países (JSON)
export async function obtenerPaisesController(req, res) {
    try {
        const paises = await obtenerTodosLosPaises();
        res.status(200).json({
            cantidad: paises.length,
            paises
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener países',
            error: error.message
        });
    }
}

// Obtener país por ID (JSON)
export async function obtenerPaisPorIdController(req, res) {
    try {
        const { id } = req.params;
        const pais = await obtenerPaisPorId(id);
        
        if (!pais) {
            return res.status(404).json({ mensaje: 'País no encontrado' });
        }
        
        res.status(200).json(pais);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener país',
            error: error.message
        });
    }
}

// Crear país
export async function crearPaisController(req, res) {
    try {
        // APLICAMOS LA LIMPIEZA AQUÍ
        const datosLimpios = procesarDatosFormulario(req.body);
        
        await crearPais(datosLimpios);
        res.redirect('/api/partials/dashboard'); // Redirige al éxito
    } catch (error) {
        // Si falla, mostramos el error (puedes mejorar esto volviendo a renderizar el form)
        res.status(400).json({ mensaje: 'Error al crear país', error: error.message });
    }
}

// Actualizar país
export async function actualizarPaisController(req, res) {
    try {
        const { id } = req.params;
        
        // APLICAMOS LA LIMPIEZA AQUÍ TAMBIÉN
        const datosLimpios = procesarDatosFormulario(req.body);

        const pais = await actualizarPais(id, datosLimpios);
        
        if (!pais) {
            return res.status(404).send('País no encontrado');
        }
        
        res.redirect('/api/partials/dashboard'); // Redirige al éxito
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al actualizar país', error: error.message });
    }
}

// Eliminar país
export async function eliminarPaisController(req, res) {
    try {
        const { id } = req.params;
        const pais = await eliminarPais(id);
        
        if (!pais) {
            return res.status(404).json({ mensaje: 'País no encontrado' });
        }

          res.redirect('/api/partials/dashboard');
        
        res.status(200).json({


            mensaje: 'País eliminado con éxito'
  
        });
       
        

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar país',
            error: error.message
        });
    }
}

// Renderizar dashboard
export async function renderDashboardController(req, res) {
    try {
        const paises = await obtenerTodosLosPaises();
        res.render('partials/dashboard', { 
            title: 'Dashboard de Países',
            paises 
        });
    } catch (error) {
        console.error('Error al renderizar dashboard:', error);
        res.status(500).send('Error al cargar el dashboard');
    }
}

// Renderizar landing
export async function renderLandingController(req, res) {
    try {
        res.render('partials/landing', { title: 'Bienvenido' });
    } catch (error) {
        res.status(500).send('Error al cargar landing');
    }
}