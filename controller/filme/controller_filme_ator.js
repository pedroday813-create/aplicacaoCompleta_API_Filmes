/********************************************************************************
 * Objetivo: Arquivo responsavel pela validacao, tratamento e manipulacao de dados para o CRUD de filme_ator
 * data: 20/05/2026
 * Autor: Pedro Rodrigues Cruz
 * versao: 1.0
 *********************************************************************************/

const config_message = require('../modulo/configMessages.js')
const filmeAtorDAO = require('../../model/DAO/filme_ator/filme_ator.js')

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

const normalizarInteiro = function(valor){
    if(!campoFoiInformado(valor))
        return null

    let valorTexto = String(valor).trim()

    if(!/^\d+$/.test(valorTexto))
        return null

    return Number(valorTexto)
}

const inserirNovoFilmeAtor = async function(filmeAtor, contentType){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(String(contentType).toUpperCase().includes('APPLICATION/JSON')){
            let validar = await validarDados(filmeAtor)

            if(validar){
                return validar
            }else{
                let result = await filmeAtorDAO.insertFilmeAtor(filmeAtor)

                if(result){
                    filmeAtor.id = result
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message
                    message.DEFAULT_MESSAGE.response.filme_ator = filmeAtor

                    return message.DEFAULT_MESSAGE
                }else{
                    return message.ERROR_INTERNAL_SERVER_MODEL
                }
            }
        }else{
            return message.ERROR_CONTENT_TYPE
        }

    } catch (error) {
        return message.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const atualizarFilmeAtor = async function(filmeAtor, id, contentType){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(String(contentType).toUpperCase().includes('APPLICATION/JSON')){
            let resultBuscarID = await buscarFilmeAtor(id)

            if(resultBuscarID.status){
                let validar = await validarDados(filmeAtor)

                if(!validar){
                    filmeAtor.id = id

                    let result = await filmeAtorDAO.updateFilmeAtor(filmeAtor)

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

const listarFilmesAtores = async function(){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        let result = await filmeAtorDAO.selectAllFilmeAtor()

        if(result){
            if(result.length > 0){
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.filmes_atores = result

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

const buscarFilmeAtor = async function(id){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(id == null || isNaN(Number(id)) || id == '' || id == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST
        }else{
            let result = await filmeAtorDAO.selectByIdFilmeAtor(id)

            if(result){
                if(result.length > 0){
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                    message.DEFAULT_MESSAGE.response.filme_ator = result[0]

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

const buscarFilmeAtorPorFilme = async function(idFilme){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(idFilme == null || isNaN(Number(idFilme)) || idFilme == '' || idFilme == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID_FILME] Invalido'
            return message.ERROR_BAD_REQUEST
        }else{
            let result = await filmeAtorDAO.selectByIdFilme(idFilme)

            if(result){
                if(result.length > 0){
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                    message.DEFAULT_MESSAGE.response.filmes_atores = result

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

const buscarFilmeAtorPorAtor = async function(idAtor){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(idAtor == null || isNaN(Number(idAtor)) || idAtor == '' || idAtor == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID_ATOR] Invalido'
            return message.ERROR_BAD_REQUEST
        }else{
            let result = await filmeAtorDAO.selectByIdAtor(idAtor)

            if(result){
                if(result.length > 0){
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                    message.DEFAULT_MESSAGE.response.filmes_atores = result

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

const excluirFilmeAtor = async function(id){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(id == null || isNaN(Number(id)) || id == '' || id == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST
        }else{
            let resultBuscarID = await buscarFilmeAtor(id)

            if(resultBuscarID.status){
                let result = await filmeAtorDAO.deleteFilmeAtor(id)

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

const validarDados = async function(filmeAtor){
    let message = JSON.parse(JSON.stringify(config_message))

    if(filmeAtor == null || typeof(filmeAtor) != 'object'){
        message.ERROR_BAD_REQUEST.field = 'BODY invalido'
        return message.ERROR_BAD_REQUEST
    }

    let idFilme = normalizarInteiro(obterValorCampo(filmeAtor, ['id_filme', 'idFilme']))
    let idAtor = normalizarInteiro(obterValorCampo(filmeAtor, ['id_ator', 'idAtor']))

    if(idFilme == null){
        message.ERROR_BAD_REQUEST.field = 'ID_FILME invalido'
        return message.ERROR_BAD_REQUEST
    }else if(idAtor == null){
        message.ERROR_BAD_REQUEST.field = 'ID_ATOR invalido'
        return message.ERROR_BAD_REQUEST
    }else{
        filmeAtor.id_filme = idFilme
        filmeAtor.id_ator = idAtor
        return false
    }
}

module.exports = {
    inserirNovoFilmeAtor,
    inserirAtoresFilme: inserirNovoFilmeAtor,
    atualizarFilmeAtor,
    listarFilmesAtores,
    buscarFilmeAtor,
    buscarFilmeAtorPorFilme,
    buscarFilmeAtorPorAtor,
    excluirFilmeAtor
}
