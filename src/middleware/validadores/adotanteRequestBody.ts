import * as yup from "yup";
import { TipoRequestBodyAdotante } from "../../tipos/tiposAdotante";
import { Request, Response, NextFunction } from "express";

const adotanteBodyValidator: yup.ObjectSchema<Omit<TipoRequestBodyAdotante, 'endereco'>> = yup.object({
    nome: yup.string().defined().required("O nome é obrigatório"),
    senha: yup.string().defined().required("A senha é obrigatória").min(6, "A senha deve conter no mínimo 6 caracteres"),
    celular: yup.string().defined().required("O celular é obrigatório"),
    foto: yup.string().optional(),
});

const middlewareValidadorBodyAdotante = async (req: Request, res: Response, next: NextFunction) => {
    try {
            await adotanteBodyValidator.validate(req.body, { abortEarly: false });
            return next();
        } catch (error) {
            const errors = error as yup.ValidationError;
            const validationErrors: Record<string, string> = {};
            errors.inner.forEach((err) => {
                if (!err.path) return;
                validationErrors[err.path] = err.message;
            });
            return res.status(400).json({ error: validationErrors });
        }
};

export default middlewareValidadorBodyAdotante;