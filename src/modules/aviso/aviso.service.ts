import { orm } from '../../config/mikro-orm';
import { Persona } from '../persona/persona.entity';
import { Dictado } from '../dictado/dictado.entity';
import { Aviso } from './aviso.entity';

class AvisoService {
  private get em() {
    return orm.em.fork();
  }

  // ========================= CREATE =========================
  async createAviso(data: {
    titulo: string;
    contenido: string;
    autorDni: number;
    dictadoId?: number;
  }) {
    const em = this.em;
    const autor = await em.findOne(Persona, { dni: data.autorDni });
    if (!autor) throw new Error('La persona autora no existe');

    let dictado: Dictado | undefined;
    if (data.dictadoId !== undefined) {
      const dictadoEncontrado = await em.findOne(Dictado, { id: data.dictadoId });
      if (!dictadoEncontrado) throw new Error('El dictado no existe');
      dictado = dictadoEncontrado;
    }

    const aviso = em.create(Aviso, {
      titulo: data.titulo,
      contenido: data.contenido,
      autor,
      dictado,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await em.persistAndFlush(aviso);

    return em.findOneOrFail(Aviso, { id: aviso.id }, {
      populate: ['autor', 'dictado', 'dictado.materia'],
    });
  }

  // ========================= READ ===========================
  async getAvisosGenerales() {
    return this.em.find(Aviso, { dictado: null }, {
      populate: ['autor'],
      orderBy: { createdAt: 'DESC' },
    });
  }

  async getAvisosByDictado(dictadoId: number) {
    return this.em.find(Aviso, { dictado: dictadoId }, {
      populate: ['autor', 'dictado', 'dictado.materia'],
      orderBy: { createdAt: 'DESC' },
    });
  }

  async getAvisoById(id: number) {
    return this.em.findOne(Aviso, { id }, {
      populate: ['autor', 'dictado', 'dictado.materia'],
    });
  }

  // ========================= UPDATE =========================
  async updateAviso(id: number, data: { titulo?: string; contenido?: string }) {
    const em = this.em;
    const aviso = await em.findOne(Aviso, { id });
    if (!aviso) return null;

    Object.assign(aviso, data);
    await em.flush();

    return em.findOne(Aviso, { id }, {
      populate: ['autor', 'dictado', 'dictado.materia'],
    });
  }

  // ========================= DELETE =========================
  async deleteAviso(id: number) {
    const em = this.em;
    const aviso = await em.findOne(Aviso, { id });
    if (!aviso) return false;

    await em.removeAndFlush(aviso);
    return true;
  }

  // ========================= RESPONSES =========================
  successResponse(message: string, data: any) {
    return { success: true, message, data };
  }

  errorResponse(message: string, errors: string[] = []) {
    return { success: false, message, errors };
  }
}

export default new AvisoService();
