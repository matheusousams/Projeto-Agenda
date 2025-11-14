import express from 'express';
import routes from './routes.js';
import path from 'path';
import helmet from 'helmet';
import csrf from 'csurf';
import 'dotenv/config';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import flash from 'connect-flash';
import { fileURLToPath } from 'url';
import { checkCsrfError, middleware, csrfMiddlware } from './src/middlewares/middleware.js';
import mongoose from 'mongoose';

const app = express();

mongoose.connect(process.env.MONGO_URI)
    .then(() => app.emit('pronto'))
    .catch(event => console.log("erro", event));

app.use(helmet());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.resolve(__dirname, 'public')));

app.use(session({
    secret: 'dsnqfnq3ken47t13g4g5463h¨&OKJ&',
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24, httpOnly: true }
}));

app.use(flash());

app.set('views', path.resolve(__dirname, 'src', 'views'));
app.set('view engine', 'ejs');

app.use(csrf());
app.use(checkCsrfError);
app.use(csrfMiddlware);

try {
    app.use(middleware);
} catch (error) {
    console.log(error);
}

app.use(routes);

app.on('pronto', () => {
    app.listen(3000, () => {
        console.log('Acessar http://localhost:3000');
        console.log('rodando a aplicação na porta 3000');
    });
});
