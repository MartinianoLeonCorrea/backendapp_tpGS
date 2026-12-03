import { Request, Response, NextFunction } from 'express';
import avisoService from './aviso.service';

// ========================= CREATE =========================
export const createAviso = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const aviso = await avisoService.createAviso(req.body);
    res.status(201).json(avisoService.successResponse('Aviso creado', aviso));
  } catch (error) {
    if (error instanceof Error && error.message === 'La persona autora no existe') {
      return res.status(404).json(avisoService.errorResponse(error.message));
    }
    if (error instanceof Error && error.message === 'El dictado no existe') {
      return res.status(404).json(avisoService.errorResponse(error.message));
    }
    next(error);
  }
};

// ========================= READ ===========================
export const getAvisosGenerales = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const avisos = await avisoService.getAvisosGenerales();
    res.status(200).json(avisoService.successResponse('Avisos generales obtenidos', avisos));
  } catch (error) {
    next(error);
  }
};

export const getAvisosByDictado = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const avisos = await avisoService.getAvisosByDictado(Number(req.params.dictadoId));
    res.status(200).json(avisoService.successResponse('Avisos del dictado obtenidos', avisos));
  } catch (error) {
    next(error);
  }
};

export const getAvisoById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const aviso = await avisoService.getAvisoById(Number(req.params.id));
    if (!aviso) {
      return res.status(404).json(avisoService.errorResponse('Aviso no encontrado'));
    }
    res.status(200).json(avisoService.successResponse('Aviso obtenido', aviso));
  } catch (error) {
    next(error);
  }
};

// ========================= UPDATE =========================
export const updateAviso = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const aviso = await avisoService.updateAviso(Number(req.params.id), req.body);
    if (!aviso) {
      return res.status(404).json(avisoService.errorResponse('Aviso no encontrado'));
    }
    res.status(200).json(avisoService.successResponse('Aviso actualizado', aviso));
  } catch (error) {
    next(error);
  }
};

// ========================= DELETE =========================
export const deleteAviso = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const eliminado = await avisoService.deleteAviso(Number(req.params.id));
    if (!eliminado) {
      return res.status(404).json(avisoService.errorResponse('Aviso no encontrado'));
    }
    res.status(200).json(
      avisoService.successResponse('Aviso eliminado', { id: Number(req.params.id) }),
    );
  } catch (error) {
    next(error);
  }
};
