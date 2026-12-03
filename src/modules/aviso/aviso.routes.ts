import { Router } from 'express';
import { validateRequest } from '../../middleware/validateRequest';
import * as avisoController from './aviso.controller';
import {
  createAvisoSchema,
  dictadoIdParamSchema,
  idParamSchema,
  updateAvisoSchema,
} from './aviso.schema';

const router = Router();

// ========================= CREATE =========================
router.post(
  '/',
  validateRequest(createAvisoSchema),
  avisoController.createAviso
);

// ========================= READ ===========================
router.get(
  '/generales',
  avisoController.getAvisosGenerales
);

router.get(
  '/dictado/:dictadoId',
  validateRequest(dictadoIdParamSchema, 'params'),
  avisoController.getAvisosByDictado
);

router.get(
  '/:id',
  validateRequest(idParamSchema, 'params'),
  avisoController.getAvisoById
);

// ========================= UPDATE =========================
router.put(
  '/:id',
  validateRequest(idParamSchema, 'params'),
  validateRequest(updateAvisoSchema),
  avisoController.updateAviso
);

// ========================= DELETE =========================
router.delete(
  '/:id',
  validateRequest(idParamSchema, 'params'),
  avisoController.deleteAviso
);

export default router;
