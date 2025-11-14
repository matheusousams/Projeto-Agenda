export const middleware = (req, res, next) => {
    res.locals.errors = req.flash('errors');
    res.locals.success = req.flash('success');
    res.locals.user = req.session.user;
    next();
};

export const checkCsrfError = (err, req, res, next) => {
    if(err) {
        return res.status(403).render('404');
    }
   next(err);
};

export const csrfMiddlware = (req, res, next) => {
    res.locals.csrfToken = req.csrfToken();
    next();
};

export const loginRequired = (req, res, next) => {
    if(!req.session.user) {
        req.flash('errors', 'Você precisa fazer login.');
        req.session.save(() => res.redirect('/'));
        return;
    }

    next();
};