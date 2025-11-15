import {
    obtenerSuperheroePorId,
    obtenerTodosLosSuperheroes,
    crearSuperheroe,
    actualizarSuperheroe,
    eliminarSuperheroePorId,
    eliminarSuperheroePorNombre
} from '../services/superheroesService.mjs';

import {
    renderizarSuperheroe,
    renderizarListaSuperheroes
} from '../views/responseView.mjs';

export async function obtenerSuperheroePorIdController(req, res) {
    try {
        const { id } = req.params;
        const superheroe = await obtenerSuperheroePorId(id);

        if (!superheroe) {
            return res.status(404).send({ mensaje: 'Superheroe no encontrado'});
        }

        const superheroeFormateado = renderizarSuperheroe(superheroe);
        res.status(200).json(superheroeFormateado);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener el superheroe', error: error.message});
    }
}

export async function obtenerTodosLosSuperheroesController(req, res) {
    try {
        const superheroes = await obtenerTodosLosSuperheroes();

        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener los superheroes', error: error.message });
    }
}

//POST - Crear uno nuevo
export async function crearSuperheroeController(req, res) {
    try {
        const nuevo = await crearSuperheroe(req.body);
        
        const superheroeFormateado = renderizarSuperheroe(nuevo);
        res.status(201).json({
            mensaje: 'Superhéroe creado correctamente',
            data: superheroeFormateado
        });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al crear superhéroe', error: error.message });
    }
}

//PUT - Actualizar por ID
export async function actualizarSuperheroeController(req, res) {
    try {
      const { id } = req.params;
      const atributos = req.body;

      console.log('Datos recibidos para actualizar:', atributos);
  
      const actualizado = await actualizarSuperheroe(id, atributos);
  
      if (!actualizado) {
        return res.status(404).json({ mensaje: 'Superhéroe no encontrado' });
      }
  
      const superheroeFormateado = renderizarSuperheroe(actualizado);
      res.status(200).json({ mensaje: 'Superhéroe actualizado correctamente', data: superheroeFormateado });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al actualizar superhéroe', error: error.message });
    }
  }

  //DELETE - Borrar por ID
export async function eliminarSuperheroePorIdController(req, res) {
    try {
      const { id } = req.params;
  
      const superheroe = await eliminarSuperheroePorId(id);
  
      if (!superheroe) {
        return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
      }
  
      const superheroeFormateado = renderizarSuperheroe(superheroe);
      res.status(200).json({ mensaje: 'Superhéroe eliminado correctamente', data: superheroeFormateado });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al eliminar superhéroe por id', error: error.message });
    }
  }

//Borrar por nombre
export async function eliminarSuperheroePorNombreController(req, res) {
    try {
      const { nombreSuperHeroe } = req.params;
  
      const superheroe = await eliminarSuperheroePorNombre(nombreSuperHeroe);
  
      if (!superheroe) {
        return res.status(404).send({ mensaje: 'Superhéroe no encontrado por nombre' });
      }
  
      const superheroeFormateado = renderizarSuperheroe(superheroe);
      res.status(200).json({ mensaje: 'Superhéroe eliminado por nombre correctamente', data: superheroeFormateado });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al borrar el superhéroe', error: error.message });
    }
  }
  


