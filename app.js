const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
//importe das controllers
const controllerFilme = require('./controller/filme/controller_filme.js')
const controllerCategoria = require('./controller/categoria/controller_categoria.js')
const controllerAtor = require('./controller/ator/controller_ator.js')
const controllerClassificacao = require('./controller/classificacao/controller_classificacao.js')
const controllerIdade = require('./controller/idade/controller_idade.js')
const controllerElenco = require('./controller/elenco/controller_elenco.js')
const controllerFilmeAtor = require('./controller/filme/controller_filme_ator.js')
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

app.post('/v1/senai/locadora/ator', bodyParserJson, async function(request, response) {
    let dados = request.body
    let contentType = request.headers['content-type']

    let result = await controllerAtor.inserirNovoAtor(dados, contentType)

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/ator', async function(request, response) {
    let result = await controllerAtor.listarAtores()

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/ator/:id', async function(request, response) {
    let id = request.params.id

    let result = await controllerAtor.buscarAtor(id)

    response.status(result.status_code)
    response.json(result)
})

app.put('/v1/senai/locadora/ator/:id', bodyParserJson, async function(request, response) {
    let contentType = request.headers['content-type']
    let id = request.params.id
    let dados = request.body

    let result = await controllerAtor.atualizarAtor(dados, id, contentType)

    response.status(result.status_code)
    response.json(result)
})

app.delete('/v1/senai/locadora/ator/:id', async function(request, response) {
    let id = request.params.id

    let result = await controllerAtor.excluirAtor(id)

    response.status(result.status_code)
    response.json(result)
})

app.post('/v1/senai/locadora/classificacao', bodyParserJson, async function(request, response) {
    let dados = request.body
    let contentType = request.headers['content-type']

    let result = await controllerClassificacao.inserirNovaClassificacao(dados, contentType)

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/classificacao', async function(request, response) {
    let result = await controllerClassificacao.listarClassificacoes()

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/classificacao/:id', async function(request, response) {
    let id = request.params.id

    let result = await controllerClassificacao.buscarClassificacao(id)

    response.status(result.status_code)
    response.json(result)
})

app.put('/v1/senai/locadora/classificacao/:id', bodyParserJson, async function(request, response) {
    let contentType = request.headers['content-type']
    let id = request.params.id
    let dados = request.body

    let result = await controllerClassificacao.atualizarClassificacao(dados, id, contentType)

    response.status(result.status_code)
    response.json(result)
})

app.delete('/v1/senai/locadora/classificacao/:id', async function(request, response) {
    let id = request.params.id

    let result = await controllerClassificacao.excluirClassificacao(id)

    response.status(result.status_code)
    response.json(result)
})

app.post('/v1/senai/locadora/idade', bodyParserJson, async function(request, response) {
    let dados = request.body
    let contentType = request.headers['content-type']

    let result = await controllerIdade.inserirNovaIdade(dados, contentType)

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/idade', async function(request, response) {
    let result = await controllerIdade.listarIdades()

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/idade/:id', async function(request, response) {
    let id = request.params.id

    let result = await controllerIdade.buscarIdade(id)

    response.status(result.status_code)
    response.json(result)
})

app.put('/v1/senai/locadora/idade/:id', bodyParserJson, async function(request, response) {
    let contentType = request.headers['content-type']
    let id = request.params.id
    let dados = request.body

    let result = await controllerIdade.atualizarIdade(dados, id, contentType)

    response.status(result.status_code)
    response.json(result)
})

app.delete('/v1/senai/locadora/idade/:id', async function(request, response) {
    let id = request.params.id

    let result = await controllerIdade.excluirIdade(id)

    response.status(result.status_code)
    response.json(result)
})

app.post('/v1/senai/locadora/elenco', bodyParserJson, async function(request, response) {
    let dados = request.body
    let contentType = request.headers['content-type']

    let result = await controllerElenco.inserirNovoElenco(dados, contentType)

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/elenco', async function(request, response) {
    let result = await controllerElenco.listarElencos()

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/elenco/:id', async function(request, response) {
    let id = request.params.id

    let result = await controllerElenco.buscarElenco(id)

    response.status(result.status_code)
    response.json(result)
})

app.put('/v1/senai/locadora/elenco/:id', bodyParserJson, async function(request, response) {
    let contentType = request.headers['content-type']
    let id = request.params.id
    let dados = request.body

    let result = await controllerElenco.atualizarElenco(dados, id, contentType)

    response.status(result.status_code)
    response.json(result)
})

app.delete('/v1/senai/locadora/elenco/:id', async function(request, response) {
    let id = request.params.id

    let result = await controllerElenco.excluirElenco(id)

    response.status(result.status_code)
    response.json(result)
})

app.post('/v1/senai/locadora/filme_ator', bodyParserJson, async function(request, response) {
    let dados = request.body
    let contentType = request.headers['content-type']

    let result = await controllerFilmeAtor.inserirNovoFilmeAtor(dados, contentType)

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/filme_ator', async function(request, response) {
    let result = await controllerFilmeAtor.listarFilmesAtores()

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/filme_ator/:id', async function(request, response) {
    let id = request.params.id

    let result = await controllerFilmeAtor.buscarFilmeAtor(id)

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/filme_ator/filme/:idFilme', async function(request, response) {
    let idFilme = request.params.idFilme

    let result = await controllerFilmeAtor.buscarFilmeAtorPorFilme(idFilme)

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/senai/locadora/filme_ator/ator/:idAtor', async function(request, response) {
    let idAtor = request.params.idAtor

    let result = await controllerFilmeAtor.buscarFilmeAtorPorAtor(idAtor)

    response.status(result.status_code)
    response.json(result)
})

app.put('/v1/senai/locadora/filme_ator/:id', bodyParserJson, async function(request, response) {
    let contentType = request.headers['content-type']
    let id = request.params.id
    let dados = request.body

    let result = await controllerFilmeAtor.atualizarFilmeAtor(dados, id, contentType)

    response.status(result.status_code)
    response.json(result)
})

app.delete('/v1/senai/locadora/filme_ator/:id', async function(request, response) {
    let id = request.params.id

    let result = await controllerFilmeAtor.excluirFilmeAtor(id)

    response.status(result.status_code)
    response.json(result)
})

app.use(function(request, response) {
    response.status(404)
    response.json({
        status: false,
        status_code: 404,
        message: 'Endpoint nao encontrado.'
    })
})

app.use(function(error, request, response, next) {
    if(error){
        response.status(400)
        response.json({
            status: false,
            status_code: 400,
            message: 'A requisicao enviada nao esta em um formato valido.'
        })
    }else{
        next()
    }
})

app.listen(8080, function() {
    console.log('Servidor rodando na porta 8080')
})
