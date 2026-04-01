import * as yup from "yup";
import { TipoRequestBodyAdotante } from "../../tipos/tiposAdotante";
import { Request, Response, NextFunction } from "express";
import EnderecoEntity from "../../entities/Endereco";

const enderecoBodyValidator: yup.ObjectSchema<Omit<EnderecoEntity, 'id'>> = yup.object({
    cidade: yup.string().defined().required("A cidade é obrigatória"),
    estado: yup.string().defined().required("O estado é obrigatório"),
});

const middlewareValidadorBodyEndereco = async (req: Request, res: Response, next: NextFunction) => {
    try {
            await enderecoBodyValidator.validate(req.body, { abortEarly: false });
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

export default middlewareValidadorBodyEndereco;