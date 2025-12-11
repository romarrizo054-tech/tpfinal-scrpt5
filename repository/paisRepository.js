import Pais from "../models/paises.js";
import IRepositoryPais from "./IRepository.js"; 

class paisesRepository {

    // 1. Obtener datos crudos y procesarlos
    async obtenerDesdeApi() {
        try {
            const response = await fetch('https://restcountries.com/v3.1/region/americas');
            const data = await response.json();
            
            // Filtramos solo los que tienen español
            const paisesConEsp = data
                .filter(pais => pais.languages && pais.languages.spa)
                .map(pais => {
                    // Lógica segura para Gini
                    let giniNormalizado = null;
                    if (pais.gini) {
                        const valores = Object.values(pais.gini);
                        giniNormalizado = valores.length > 0 ? valores[valores.length - 1] : null;
                    }
                    
                    // Lógica segura para Nombres (Uso optional chaining ?. para que no explote)
                    const nombreComun = pais.name?.nativeName?.spa?.common || pais.name.common;
                    const nombreOficial = pais.name?.nativeName?.spa?.official || pais.name.official;

                    return {
                        pais: nombreComun,        // Este es el campo que busca tu dashboard
                        nombreOficial: nombreOficial,
                        capital: pais.capital || ['Sin Capital'],
                        habitantes: pais.population,
                        gini: giniNormalizado,
                        region: pais.region,
                        subRegion: pais.subregion,
                        lenguajes: pais.languages ? Object.values(pais.languages) : [],
                        latitudLongitud: pais.latlng || [],
                        area: pais.area,
                        zonasHorarias: pais.timezones || [],
                        paisesVecinos: pais.borders || [],
                        creador: 'Rocio Carrizo'
                    };
                });

            return paisesConEsp;
        } catch (error) {
            console.error('ERROR al obtener paises de API:', error);
            throw error;
        }
    }

    // 2. Guardar en BD (CORREGIDO: Usa $set en lugar de $setOnInsert)
    async insertarDesdeApi(paisesData) {
        const operaciones = paisesData.map(pais => ({
            updateOne: {
                filter: { 
                    nombreOficial: pais.nombreOficial,
                    creador: 'Rocio Carrizo' 
                },
                update: { $set: pais }, // <--- CAMBIO CLAVE: $set fuerza la actualización
                upsert: true
            }
        }));
    
        return await Pais.bulkWrite(operaciones);
    }

    // 3. NUEVO: Borrar solo tus países (Limpieza)
    async eliminarMisPaises() {
        return await Pais.deleteMany({ creador: 'Rocio Carrizo' });
    }

    // Métodos estándar
    async obtenerTodos() {

        return await Pais.find({});
    }

    async obtenerPorId(id) {
        return await Pais.findById(id);
    }

    async crear(paisData) {
        const nuevoPais = new Pais(paisData);
        return await nuevoPais.save();
    }

    async actualizar(id, paisData) {
        return await Pais.findByIdAndUpdate(id, paisData, { new: true });
    }

    async eliminar(id) {
        return await Pais.findByIdAndDelete(id);
    }
}

export default new paisesRepository();