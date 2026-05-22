/********************************************************************************
 * Objetivo: Arquivo responsavel pela validacao, tratamento e manipulacao de dados para o CRUD de atores
 * data: 20/05/2026
 * Autor: Pedro Rodrigues Cruz
 * versao: 1.0
 *********************************************************************************/

const config_message = require('../modulo/configMessages.js')
const atorDAO = require('../../model/DAO/ator/ator.js')

const campoFoiInformado = function(valor){
    if(valor == null || valor == undefined)
        return false

    if(typeof(valor) == 'string' && valor.trim() == '')
        return false

    return true
}

const normalizarTexto = function(valor){
    if(!campoFoiInformado(valor))
        return null

    return String(valor).trim()
}

const normalizarInteiro = function(valor, obrigatorio = true){
    if(!campoFoiInformado(valor))
        return obrigatorio ? null : undefined

    let valorTexto = String(valor).trim()

    if(!/^\d+$/.test(valorTexto))
        return null

    return Number(valorTexto)
}

const inserirNovoAtor = async function(ator, contentType){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(String(contentType).toUpperCase().includes('APPLICATION/JSON')){
            let validar = await validarDados(ator)

            if(validar){
                return validar
            }else{
                let result = await atorDAO.insertAtor(ator)

                if(result){
                    ator.id = result
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message
                    message.DEFAULT_MESSAGE.response.ator = ator

                    return message.DEFAULT_MESSAGE
                }else{
                    return message.ERROR_INTERNAL_SERVER_MODEL
                }
            }
        }else{
            return message.ERROR_CONTENT_TYPE
        }

    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const atualizarAtor = async function(ator, id, contentType){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(String(contentType).toUpperCase().includes('APPLICATION/JSON')){
            let resultBuscarID = await buscarAtor(id)

            if(resultBuscarID.status){
                let validar = await validarDados(ator)

                if(!validar){
                    ator.id = id

                    let result = await atorDAO.updateAtor(ator)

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

const listarAtores = async function(){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        let result = await atorDAO.selectAllAtor()

        if(result){
            if(result.length > 0){
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.atores = result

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

const buscarAtor = async function(id){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(id == null || isNaN(Number(id)) || id == '' || id == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST
        }else{
            let result = await atorDAO.selectByIdAtor(id)

            if(result){
                if(result.length > 0){
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                    message.DEFAULT_MESSAGE.response.ator = result[0]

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

const excluirAtor = async function(id){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(id == null || isNaN(Number(id)) || id == '' || id == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST
        }else{
            let resultBuscarID = await buscarAtor(id)

            if(resultBuscarID.status){
                let result = await atorDAO.deleteAtor(id)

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

const validarDados = async function(ator){
    let message = JSON.parse(JSON.stringify(config_message))

    if(ator == null || typeof(ator) != 'object'){
        message.ERROR_BAD_REQUEST.field = 'BODY invalido'
        return message.ERROR_BAD_REQUEST
    }

    let nome = normalizarTexto(ator.nome)
    let experiencia = normalizarInteiro(ator.experiencia, false)

    if(nome == null || nome.length > 15){
        message.ERROR_BAD_REQUEST.field = 'NOME invalido'
        return message.ERROR_BAD_REQUEST
    }else if(experiencia == null){
        message.ERROR_BAD_REQUEST.field = 'EXPERIENCIA invalida'
        return message.ERROR_BAD_REQUEST
    }else{
        ator.nome = nome
        ator.experiencia = experiencia == undefined ? null : experiencia
        return false
    }
}

module.exports = {
    inserirNovoAtor,
    atualizarAtor,
    listarAtores,
    buscarAtor,
    excluirAtor
}
