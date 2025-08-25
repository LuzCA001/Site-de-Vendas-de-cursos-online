const express = require('express');
const session = require('express-session');

const app = express();
const porta = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('publico'));

app.use(session({
    secret: 'uma-chave-secreta-qualquer-123',
    resave: false,
    saveUninitialized: true,
}));

app.set('view engine', 'ejs');
app.set('views', 'paginas');

const listaDeCursos = [
    { id: 1, nome: 'Desenvolvimento Web com NodeJS', dataInicio: '10/09/2025', duracao: '8 semanas', preco: 1200.00, descricao: 'Aprenda a criar sites incríveis com Node.js.', cargaHoraria: 60, instrutor: 'Ana Silva', nivel: 'Intermediário', vagas: 15, imagem: "https://i.pinimg.com/736x/4d/fc/38/4dfc38802784bcf687f616e7e5a4370c.jpg" },
    { id: 2, nome: 'Frontend com React', dataInicio: '15/09/2025', duracao: '10 semanas', preco: 1500.00, descricao: 'Crie interfaces bonitas e rápidas com React.', cargaHoraria: 80, instrutor: 'Carlos Pereira', nivel: 'Intermediário', vagas: 10, imagem: 'https://coodesh.com/blog/wp-content/uploads/2020/09/front-end-react-1152x648.png' },
    { id: 3, nome: 'Introdução ao CSS', dataInicio: '20/09/2025', duracao: '4 semanas', preco: 600.00, descricao: 'Deixe suas páginas com a sua cara usando CSS.', cargaHoraria: 30, instrutor: 'Mariana Costa', nivel: 'Iniciante', vagas: 25, imagem: 'https://hermes.dio.me/articles/cover/a6872803-831f-48fa-a9c0-66cf2cacd251.jpg' }
];

const usuarioFixo = {
    email: 'aluno@email.com',
    senha: '123'
};

function verificarLogin(req, res, proximaEtapa) {
    if (req.session.usuario) {
        proximaEtapa();
    } else {
        res.redirect('/entrar');
    }
}

app.get('/', (req, res) => {
    res.render('inicio', { 
        cursos: listaDeCursos, 
        usuario: req.session.usuario 
    });
});

app.get('/entrar', (req, res) => {
    res.render('entrar', { erro: null });
});

app.post('/entrar', (req, res) => {
    const emailDigitado = req.body.email;
    const senhaDigitada = req.body.senha;

    if (emailDigitado === usuarioFixo.email && senhaDigitada === usuarioFixo.senha) {
    req.session.usuario = usuarioFixo;

    // Força o salvamento da sessão ANTES de redirecionar
    req.session.save(err => {
        if (err) {
            // Se der algum erro ao salvar a sessão, podemos registrar no console
            console.log('Erro ao salvar a sessão:', err);
        }
        // Após salvar com sucesso, redirecionamos com segurança
        res.redirect('/');
    });
} else {
    res.render('entrar', { 
        erro: 'E-mail ou senha inválidos!', 
        usuario: req.session.usuario 
    });
}
});

app.get('/curso/:id', verificarLogin, (req, res) => {
    const idDoCurso = parseInt(req.params.id);
    const cursoEncontrado = listaDeCursos.find(curso => curso.id === idDoCurso);

    if (cursoEncontrado) {
        res.render('curso', { curso: cursoEncontrado });
    } else {
        res.status(404).send('Ops! Curso não encontrado.');
    }
});

app.get('/sair', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/entrar');
    });
});

app.listen(porta, () => {
    console.log(`Servidor iniciado! Acesse em http://localhost:${porta}`);
});