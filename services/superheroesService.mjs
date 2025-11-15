import superHeroRepository from '../repositories/SuperHeroRepository.mjs';

export async function obtenerSuperheroePorId(id) {
    return await superHeroRepository.obtenerPorId(id);
}

export async function obtenerTodosLosSuperheroes() {
    return await superHeroRepository.obtenerTodos();
}

export async function crearSuperheroe(datos) {
    return await superHeroRepository.crear(datos); 
  }

export async function actualizarSuperheroe(id, atributos) {
    const superheroe = await superHeroRepository.obtenerPorId(id);

    if (!superheroe) {
      return null;
    }
    return await superHeroRepository.actualizar(id, atributos);
}

export async function eliminarSuperheroePorId(id) {
    const superheroe = await superHeroRepository.obtenerPorId(id);

    if (!superheroe) {
      return null;
    } 
    return await superHeroRepository.eliminarPorId(id); 

  }

  export async function eliminarSuperheroePorNombre(nombre) {
    const superheroe = await superHeroRepository.eliminarPorNombre(nombre);
    return superheroe || null;
    }
 
