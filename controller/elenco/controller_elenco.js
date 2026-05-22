/********************************************************************************
 * Objetivo: Arquivo responsavel pela validacao, tratamento e manipulacao de dados para o CRUD de elencos
 * data: 20/05/2026
 * Autor: Pedro Rodrigues Cruz
 * versao: 1.0
 *********************************************************************************/

const config_message = require('../modulo/configMessages.js')
const elencoDAO = require('../../model/DAO/elenco/elenco.js')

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

const inserirNovoElenco = async function(elenco, contentType){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(String(contentType).toUpperCase().includes('APPLICATION/JSON')){
            let validar = await validarDados(elenco)

            if(validar){
                return validar
            }else{
                let result = await elencoDAO.insertElenco(elenco)

                if(result){
                    elenco.id = result
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message
                    message.DEFAULT_MESSAGE.response.elenco = elenco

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

const atualizarElenco = async function(elenco, id, contentType){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(String(contentType).toUpperCase().includes('APPLICATION/JSON')){
            let resultBuscarID = await buscarElenco(id)

            if(resultBuscarID.status){
                let validar = await validarDados(elenco)

                if(!validar){
                    elenco.id = id

                    let result = await elencoDAO.updateElenco(elenco)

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

const listarElencos = async function(){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        let result = await elencoDAO.selectAllElenco()

        if(result){
            if(result.length > 0){
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.elencos = result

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

const buscarElenco = async function(id){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(id == null || isNaN(Number(id)) || id == '' || id == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST
        }else{
            let result = await elencoDAO.selectByIdElenco(id)

            if(result){
                if(result.length > 0){
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                    message.DEFAULT_MESSAGE.response.elenco = result[0]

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

const excluirElenco = async function(id){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(id == null || isNaN(Number(id)) || id == '' || id == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST
        }else{
            let resultBuscarID = await buscarElenco(id)

            if(resultBuscarID.status){
                let result = await elencoDAO.deleteElenco(id)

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

const validarDados = async function(elenco){
    let message = JSON.parse(JSON.stringify(config_message))

    if(elenco == null || typeof(elenco) != 'object'){
        message.ERROR_BAD_REQUEST.field = 'BODY invalido'
        return message.ERROR_BAD_REQUEST
    }

    let nome = normalizarTexto(elenco.nome)

    if(nome == null || nome.length > 100){
        message.ERROR_BAD_REQUEST.field = 'NOME invalido'
        return message.ERROR_BAD_REQUEST
    }else{
        elenco.nome = nome
        return false
    }
}

module.exports = {
    inserirNovoElenco,
    atualizarElenco,
    listarElencos,
    buscarElenco,
    excluirElenco
}
