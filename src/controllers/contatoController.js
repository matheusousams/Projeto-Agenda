import Contato from "../models/ContatoModel.js";

export const index = (req, res) => {
    res.render('contato', {
        contato: {}
    });
};

export const register = async (req, res) => {

    try {

        const contato = new Contato(req.body);
        await contato.register();

        if (contato.errors.length > 0) {
            req.flash('errors', contato.errors);
            req.session.save(() => res.redirect(req.get('Referer') || '/contato/index'));
            return;
        }

        req.flash('success', 'O registro do contato com feito com sucesso.');
        req.session.save(() => res.redirect(`/contato/index/${contato.contato._id}`));
        return;

    } catch (error) {

        console.log(error);
        return res.render('404');
    }
};

export const editIndex = async (req, res) => {

    if (!req.params.id) return res.render('404');

    const contato = await Contato.buscaPorId(req.params.id);

    if (!contato) return res.render('404');

    res.render('contato', { contato });
};

export const edit = async (req, res) => {

    try {

        if (!req.params.id) return res.render('404');
        const contato = new Contato(req.body);
        await contato.edit(req.params.id);

        if (contato.errors.length > 0) {
            req.flash('errors', contato.errors);
            req.session.save(() => res.redirect(req.get('Referer') || '/contato/index'));
            return;
        }

        req.flash('success', 'O registro do contato com feito com sucesso.');
        req.session.save(() => res.redirect(`/contato/index/${contato.contato._id}`));
        return;
    } catch (error) {
        console.log(error);
        res.render('404');
    }
};

export const deletar = async (req, res) => {
    if (!req.params.id) return res.render('404');

    const contato = await Contato.delete(req.params.id);
    if (!contato) return res.render('404');

    req.flash('success', 'O contato foi apagado com sucesso.');
    req.session.save(() => res.redirect(req.get('Referer') || '/contato/index'));
    return;
}; 