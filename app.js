const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
//importe das controllers
const controllerFilme = require('./controller/filme/controller_filme.js')
const controllerCategoria = require('./controller/categoria/controller_categoria.js')
const bodyParserJson = bodyParser.json() //Criando um objeto para manipular dados no body da API em formato JSON
//criando um objeto para manipular o express
const app = express()
//conjunto de permissões a serem aplicadas no CORS da API
const corsOptions = {
    origin: ['*'], // A origem da requisição, podendo ser o IP ou o * que siginifica que qualquer dominio pode acessar a API
    methods: 'GET, POST, PUT, DELETE, OPTIONS', //Versao que serao liberados para acessar a API (GET, POST, PUT, DELETE)
    allowedHeaders: ['Content-Type', 'Authorization'] //Tipos de cabeçalhos que serao aceitos pela API
}
app.use(cors(corsOptions)) //aplicando as regras de CORS na API
app.post('/v1/senai/locadora/filme', bodyParserJson, async function(request, response) {
    //recebe o conteudo dentro do body da requisição e armazena em uma variavel
    let dados = request.body
    //recebe o tipo de conteúdo enviado no cabeçario da requisição
    let contentType = request.headers['content-type']

    let result = await controllerFilme.inserirNovoFilme(dados, contentType)
    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/filme', async function(request, response) {
    let result = await controllerFilme.listarFilmes()

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/filme/:id', async function(request, response) {

    let id = request.params.id

    let result = await controllerFilme.buscarFilme(id)

    response.status(result.status_code)
    response.json(result)
})

app.put('/v1/senai/locadora/filme/:id', bodyParserJson, async function(request, response) {

    //recebe o conteudo dentro do body da requisição e armazena em uma variavel
    let contentType = request.headers['content-type']

    //recebe o ID do resgitro a ser atualizada
    let id = request.params.id

    //recebe o conteudo dentro do body da requisição e armazena em uma variavel
    let dados = request.body

    let result = await controllerFilme.atualizarFilme(dados, id, contentType)

    response.status(result.status_code)
    response.json(result)

})

app.delete('/v1/senai/locadora/filme/:id', async function(request, response) {
    let id = request.params.id

    let result = await controllerFilme.excluirFilme(id)

    response.status(result.status_code)
    response.json(result)
})

app.post('/v1/senai/locadora/categoria', bodyParserJson, async function(request, response) {
    let dados = request.body
    let contentType = request.headers['content-type']

    let result = await controllerCategoria.inserirNovaCategoria(dados, contentType)

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/categoria', async function(request, response) {
    let result = await controllerCategoria.listarCategorias()

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/categoria/:id', async function(request, response) {
    let id = request.params.id

    let result = await controllerCategoria.buscarCategoria(id)

    response.status(result.status_code)
    response.json(result)
})

app.put('/v1/senai/locadora/categoria/:id', bodyParserJson, async function(request, response) {
    let contentType = request.headers['content-type']
    let id = request.params.id
    let dados = request.body

    let result = await controllerCategoria.atualizarCategoria(dados, id, contentType)

    response.status(result.status_code)
    response.json(result)
})

app.delete('/v1/senai/locadora/categoria/:id', async function(request, response) {
    let id = request.params.id

    let result = await controllerCategoria.excluirCategoria(id)

    response.status(result.status_code)
    response.json(result)
})

app.delete('/v1/senai/locadora/Ator/', async function(request, response) {
    

})

app.listen(8080, function() {
    console.log('Servidor rodando na porta 8080')
})

