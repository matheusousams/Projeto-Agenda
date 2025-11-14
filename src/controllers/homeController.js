import Contato from "../models/ContatoModel.js";

export const paginaInicial = async (req, res) => {
    const contatos = await Contato.buscaContatos();
    res.render('index', { contatos });
}; 