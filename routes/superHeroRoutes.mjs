import express from 'express';
import { validacionesSuperheroe } from '../middlewares/validacionesSuperheroe.mjs';
import pkg from 'express-validator';

const { validationResult } = pkg;
const router = express.Router(); 

/**import {
  obtenerTodosLosSuperheroesController,
  crearSuperheroeController,
  actualizarSuperheroeController,
  eliminarSuperheroePorIdController,
  eliminarSuperheroePorNombreController,
  obtenerSuperheroePorIdController
} from '../controllers/superheroesController.mjs'; **/


router.post('/heroes', validacionesSuperheroe, (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errors: errores.array() });
  }
  res.status(201).json({ mensaje: "Superheroe creado correctamente", data: req.body });
});

export default router;


