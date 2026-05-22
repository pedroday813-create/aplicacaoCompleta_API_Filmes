/********************************************************************************
 * Objetivo: Arquivo responsavel pela validacao, tratamento e manipulacao de dados para o CRUD de filmes
 * data: 17/04/2026
 * Autor: Pedro Rodrigues Cruz
 * versao: 1.0
 *********************************************************************************/

const config_message = require('../modulo/configMessages.js')
const filmeDAO = require('../../model/DAO/filme/filme.js')

const controller_classificacao = require('../classificacao/controller_classificacao.js')
const controller_filme_ator = require('./controller_filme_ator.js')

const campoFoiInformado = function(valor){
    if(valor == null || valor == undefined)
        return false

    if(typeof(valor) == 'string' && valor.trim() == '')
        return false

    return true
}

const obterValorCampo = function(objeto, campos){
    if(objeto == null || objeto == undefined)
        return undefined

    for(let campo of campos){
        if(objeto[campo] !== undefined)
            return objeto[campo]
    }

    return undefined
}

const normalizarTexto = function(valor){
    if(!campoFoiInformado(valor))
        return null

    return String(valor).trim()
}

const normalizarDataLancamento = function(valor){
    if(!campoFoiInformado(valor))
        return null

    let valorTexto = String(valor).trim()

    if(!/^\d{4}-\d{2}-\d{2}$/.test(valorTexto))
        return null

    let data = new Date(`${valorTexto}T00:00:00`)

    if(isNaN(data.getTime()))
        return null

    return valorTexto
}

const normalizarDuracao = function(valor){
    if(!campoFoiInformado(valor))
        return null

    let valorTexto = String(valor).trim()

    if(/^\d{2}:\d{2}$/.test(valorTexto))
        valorTexto = `${valorTexto}:00`

    if(!/^\d{2}:\d{2}:\d{2}$/.test(valorTexto))
        return null

    let partes = valorTexto.split(':').map(Number)

    if(partes[1] > 59 || partes[2] > 59)
        return null

    return valorTexto
}

const normalizarDecimal = function(valor, inteiros, decimais){
    if(!campoFoiInformado(valor))
        return null

    let valorTexto = String(valor).trim().replace(',', '.')
    let regex = new RegExp(`^\\d{1,${inteiros}}(\\.\\d{1,${decimais}})?$`)

    if(!regex.test(valorTexto))
        return null

    return Number(valorTexto)
}

const normalizarInteiroOpcional = function(valor){
    if(!campoFoiInformado(valor))
        return null

    let valorTexto = String(valor).trim()

    if(!/^\d+$/.test(valorTexto))
        return null

    return Number(valorTexto)
}

const obterIdClassificacao = function(filme){
    let idClassificacao = obterValorCampo(filme, ['id_classificacao', 'idClassificacao'])

    if(!campoFoiInformado(idClassificacao) && filme.id && typeof(filme.id) == 'object')
        idClassificacao = filme.id.classificacao

    if(!campoFoiInformado(idClassificacao) && filme.classificacao && typeof(filme.classificacao) == 'object')
        idClassificacao = filme.classificacao.id

    return idClassificacao
}

const inserirNovoFilme = async function(filme, contentType) {
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if (String(contentType).toUpperCase().includes('APPLICATION/JSON')) {
            let validar = await validarDados(filme)

            if (validar) {
                return validar
            } else {
                let result = await filmeDAO.insertFilme(filme)

                if (result) {
                    filme.id = result

                    if(Array.isArray(filme.atores)){
                        for (let ator of filme.atores) {
                            let filmeAtor = {
                                id_filme: filme.id,
                                id_ator: ator.id
                            }

                            if (!resultInserirFilmeAtor) {
                                console.log(`Erro ao inserir relação entre filme ${filme.id} e ator ${ator.id}`)
                                
                            }

                            await controller_filme_ator.inserirNovoFilmeAtor(filmeAtor, contentType)
                        }
                    }

                    message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message
                    message.DEFAULT_MESSAGE.response.filme = filme
                } else {
                    return message.ERROR_INTERNAL_SERVER_MODEL
                }

                return message.DEFAULT_MESSAGE
            }
        } else {
            return message.ERROR_CONTENT_TYPE
        }

    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const atualizarFilme = async function(filme, id, contentType) {
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if (String(contentType).toUpperCase().includes('APPLICATION/JSON')){
            let resultBuscarID = await buscarFilme(id)

            if(resultBuscarID.status){
                let validar = await validarDados(filme)

                if(!validar){
                    filme.id = id
                    let result = await filmeDAO.updateFilme(filme)

                    if(result){
                        message.DEFAULT_MESSAGE.status = message.SUCCESS_UPDATED_ITEM.status
                        message.DEFAULT_MESSAGE.status_code = message.SUCCESS_UPDATED_ITEM.status_code
                        message.DEFAULT_MESSAGE.message = message.SUCCESS_UPDATED_ITEM.message

                        return message.DEFAULT_MESSAGE
                    }else{
                        return message.ERROR_INTERNAL_SERVER_MODEL
                    }
                }else{
                    return validar
                }
            }else{
                return resultBuscarID
            }
        }else{
            return message.ERROR_CONTENT_TYPE
        }
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const listarFilmes = async function() {
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        let result = await filmeDAO.selectAllFilme()

        if(result){
            if(result.length > 0){
                for(let filme of result){
                    if(filme.id_classificacao){
                        let resultClassificacao = await controller_classificacao.buscarClassificacao(filme.id_classificacao)

                        if(resultClassificacao.status){
                            filme.classificacao = resultClassificacao.response.classificacao
                        }
                    }
                }

                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.filmes = result

                return message.DEFAULT_MESSAGE
            }else{
                return message.ERROR_NOT_FOUND
            }
        }else{
            return message.ERROR_INTERNAL_SERVER_MODEL
        }

    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const buscarFilme = async function(id){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(id == null || isNaN(Number(id)) || id == '' || id == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST
        }else{
            let result = await filmeDAO.selectByIdFilme(id)

            if(result){
                if(result.length > 0){
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                    message.DEFAULT_MESSAGE.response.filme = result[0]

                    return message.DEFAULT_MESSAGE
                }else{
                    return message.ERROR_NOT_FOUND
                }
            }else{
                return message.ERROR_INTERNAL_SERVER_MODEL
            }
        }
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const excluirFilme = async function(id){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(id == null || isNaN(Number(id)) || id == '' || id == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST
        }else{
            let resultBuscarID = await buscarFilme(id)

            if(resultBuscarID.status){
                let result = await filmeDAO.deleteFilme(id)

                if(result){
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_DELETED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_DELETED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_DELETED_ITEM.message

                    return message.DEFAULT_MESSAGE
                }else{
                    return message.ERROR_INTERNAL_SERVER_MODEL
                }
            }else{
                return resultBuscarID
            }
        }
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const validarDados = async function(filme) {
    let message = JSON.parse(JSON.stringify(config_message))

    if(filme == null || typeof(filme) != 'object'){
        message.ERROR_BAD_REQUEST.field = 'BODY invalido'
        return message.ERROR_BAD_REQUEST
    }

    let nome = normalizarTexto(obterValorCampo(filme, ['nome']))
    let dataLancamento = normalizarDataLancamento(obterValorCampo(filme, ['data_lancamento', 'datalancamento', 'dataLancamento']))
    let duracao = normalizarDuracao(obterValorCampo(filme, ['duracao', 'dutacao']))
    let sinopse = normalizarTexto(obterValorCampo(filme, ['sinopse', 'snopse']))
    let avaliacaoBruta = obterValorCampo(filme, ['avaliacao'])
    let avaliacao = campoFoiInformado(avaliacaoBruta) ? normalizarDecimal(avaliacaoBruta, 1, 2) : null
    let valor = normalizarDecimal(obterValorCampo(filme, ['valor']), 3, 2)
    let capaBruta = obterValorCampo(filme, ['capa'])
    let capa = normalizarTexto(capaBruta)
    let idClassificacaoBruto = obterIdClassificacao(filme)
    let idClassificacao = normalizarInteiroOpcional(idClassificacaoBruto)

    if (nome == null || nome.length > 80){
        message.ERROR_BAD_REQUEST.field = 'NOME invalido'
        return message.ERROR_BAD_REQUEST
    }else if(dataLancamento == null){
        message.ERROR_BAD_REQUEST.field = 'DATA_LANCAMENTO invalido'
        return message.ERROR_BAD_REQUEST
    }else if(duracao == null){
        message.ERROR_BAD_REQUEST.field = 'DURACAO invalido'
        return message.ERROR_BAD_REQUEST
    }else if(sinopse == null){
        message.ERROR_BAD_REQUEST.field = 'SINOPSE invalido'
        return message.ERROR_BAD_REQUEST
    }else if(campoFoiInformado(avaliacaoBruta) && avaliacao == null){
        message.ERROR_BAD_REQUEST.field = 'AVALIACAO invalido'
        return message.ERROR_BAD_REQUEST
    }else if(valor == null){
        message.ERROR_BAD_REQUEST.field = 'VALOR invalido'
        return message.ERROR_BAD_REQUEST
    }else if(campoFoiInformado(capaBruta) && (capa == null || capa.length > 255)){
        message.ERROR_BAD_REQUEST.field = 'CAPA invalido'
        return message.ERROR_BAD_REQUEST
    }else if(campoFoiInformado(idClassificacaoBruto) && idClassificacao == null){
        message.ERROR_BAD_REQUEST.field = 'ID CLASSIFICACAO invalido'
        return message.ERROR_BAD_REQUEST
    }else{
        filme.nome = nome
        filme.data_lancamento = dataLancamento
        filme.duracao = duracao
        filme.snopse = sinopse
        filme.avaliacao = avaliacao
        filme.valor = valor
        filme.capa = capa
        filme.id_classificacao = idClassificacao
        return false
    }
}

module.exports = {
    inserirNovoFilme,
    atualizarFilme,
    listarFilmes,
    buscarFilme,
    excluirFilme
}
