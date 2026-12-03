import Joi from 'joi';

export const createAvisoSchema = Joi.object({
  titulo: Joi.string().min(2).max(150).required().trim(),
  contenido: Joi.string().min(1).max(2000).required().trim(),
  autorDni: Joi.number().integer().positive().required(),
  dictadoId: Joi.number().integer().positive().optional(),
});

export const updateAvisoSchema = Joi.object({
  titulo: Joi.string().min(2).max(150).trim(),
  contenido: Joi.string().min(1).max(2000).trim(),
}).min(1);

export const idParamSchema = Joi.object({
  id: Joi.number().integer().positive().required(),
});

export const dictadoIdParamSchema = Joi.object({
  dictadoId: Joi.number().integer().positive().required(),
});
