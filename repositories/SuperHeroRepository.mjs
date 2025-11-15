import SuperHero from '../models/SuperHero.mjs';
import { IRepository } from './IRepository.mjs';

export class SuperHeroRepository extends IRepository {
    async obtenerPorId(id) {
        return await SuperHero.findById(id);
    }

    async obtenerTodos() {
        return await SuperHero.find({});
    }

    async crear(datos) {
        const nuevo = new SuperHero(datos);
        return await nuevo.save ();
      }
    
    async actualizar(id, atributos) {
      return await SuperHero.findByIdAndUpdate(id, atributos, { new: true });
      }
    
    async eliminarPorId(id) {
      return await SuperHero.findByIdAndDelete(id);
      }
    
    async eliminarPorNombre(nombre) {
        return await SuperHero.findOneAndDelete({ nombreSuperHeroe: nombre});
      }     
       
}

export default new SuperHeroRepository();
