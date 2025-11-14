import { Router } from 'express';
import { paginaInicial } from './src/controllers/homeController.js';
import { index, register, login, logout } from './src/controllers/loginController.js';
import { index as contatoIndex, register as contatoRegister, editIndex, edit, deletar } from './src/controllers/contatoController.js'
import { loginRequired } from './src/middlewares/middleware.js';

const routes = Router();

//rotas da home
routes.get('/', paginaInicial);

//rotas de login
routes.get('/login/index', index)
routes.post('/login/register', register);
routes.post('/login/login', login);
routes.get('/login/logout', logout);

//rotas de contato
routes.get('/contato/index', loginRequired, contatoIndex);
routes.post('/contato/register', loginRequired, contatoRegister);
routes.get('/contato/index/:id', loginRequired, editIndex);
routes.post('/contato/edit/:id', loginRequired, edit);
routes.get('/contato/delete/:id', loginRequired, deletar);

export default routes;
