import PaisRepository from '../repository/paisRepository.js';

// Obtener países de la API externa
export async function obtenerPaisesDeAPI() {
    try {
        const response = await fetch('https://restcountries.com/v3.1/region/america');
        const paises = await response.json();
        console.log(` Obtenidos ${paises.length} países de América`);
        return paises;
    } catch (error) {
        console.error(' Error al obtener países:', error);
        throw error;
    }
}

// Filtrar países con español
export function filtrarPaisesConEspanol(paises) {
    return paises.filter(pais => pais.languages && pais.languages.spa);
}

// --- AQUÍ ESTABA EL PROBLEMA, ESTA ES LA VERSIÓN CORREGIDA ---
export function limpiarDatosPais(pais) {
    
    // 1. Aplanar Gini: De objeto {2019: 45} a número 45
    let giniValue = null;
    if (pais.gini) {
        const values = Object.values(pais.gini);
        giniValue = values[values.length - 1]; // Tomamos el último valor disponible
    }

    // 2. Aplanar Nombre: Buscar el oficial en español, o usar el oficial general
    let nombreOficial = pais.name.official;
    if (pais.name.nativeName && pais.name.nativeName.spa) {
        nombreOficial = pais.name.nativeName.spa.official;
    }

    // 3. Retornar SOLO lo que pide el Modelo (Schema)
    return {
        nombre: nombreOficial,
        capital: pais.capital || [],
        borders: pais.borders || [],
        area: pais.area,
        population: pais.population,
        gini: giniValue,
        timezones: pais.timezones || [],
        creador: "Rocio Carrizo" 
    };
}

// Cargar países desde la API y guardar en BD
export async function cargarPaisesDesdeAPI() {
    try {
        const todosLosPaises = await obtenerPaisesDeAPI();
        const paisesConEspanol = filtrarPaisesConEspanol(todosLosPaises);
        
        console.log(` Filtrados ${paisesConEspanol.length} países con español`);
        
        // OJO: Esto borra todo y vuelve a escribir. 
        // Si quisieras "Upsert" (actualizar si existe), tendríamos que cambiar el repositorio.
        await PaisRepository.limpiarColeccion();
        console.log(' Colección limpiada');
        
        const paisesLimpios = paisesConEspanol.map(pais => limpiarDatosPais(pais));
        
        // Insertamos los datos ya limpios
        await PaisRepository.insertarMuchos(paisesLimpios);
        
        console.log(` Guardados ${paisesLimpios.length} países`);
        return paisesLimpios;
    } catch (error) {
        console.error(' Error:', error);
        throw error;
    }
}

// Servicios CRUD (Pasan directo al repo)
export async function obtenerTodosLosPaises() {
    return await PaisRepository.obtenerTodos();
}

export async function obtenerPaisPorId(id) {
    return await PaisRepository.obtenerPorId(id);
}

export async function crearPais(paisData) {
    return await PaisRepository.crear(paisData);
}

export async function actualizarPais(id, paisData) {
    return await PaisRepository.actualizar(id, paisData);
}

export async function eliminarPais(id) {
    return await PaisRepository.eliminar(id);
}