/********************************************************************************
 * Objetivo: Arquivo responsavel pela validacao, tratamento e manipulacao de dados para o CRUD de idades
 * data: 20/05/2026
 * Autor: Pedro Rodrigues Cruz
 * versao: 1.0
 *********************************************************************************/

const config_message = require('../modulo/configMessages.js')
const idadeDAO = require('../../model/DAO/idade/idade.js')

const campoFoiInformado = function(valor){
    if(valor == null || valor == undefined)
        return false

    if(typeof(valor) == 'string' && valor.trim() == '')
        return false

    return true
}

const normalizarInteiro = function(valor){
    if(!campoFoiInformado(valor))
        return null

    let valorTexto = String(valor).trim()

    if(!/^\d+$/.test(valorTexto))
        return null

    return Number(valorTexto)
}

const inserirNovaIdade = async function(idade, contentType){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(String(contentType).toUpperCase().includes('APPLICATION/JSON')){
            let validar = await validarDados(idade)

            if(validar){
                return validar
            }else{
                let result = await idadeDAO.insertIdade(idade)

                if(result){
                    idade.id = result
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message
                    message.DEFAULT_MESSAGE.response.idade = idade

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

const atualizarIdade = async function(idade, id, contentType){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(String(contentType).toUpperCase().includes('APPLICATION/JSON')){
            let resultBuscarID = await buscarIdade(id)

            if(resultBuscarID.status){
                let validar = await validarDados(idade)

                if(!validar){
                    idade.id = id

                    let result = await idadeDAO.updateIdade(idade)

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

const listarIdades = async function(){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        let result = await idadeDAO.selectAllIdade()

        if(result){
            if(result.length > 0){
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.idades = result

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

const buscarIdade = async function(id){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(id == null || isNaN(Number(id)) || id == '' || id == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST
        }else{
            let result = await idadeDAO.selectByIdIdade(id)

            if(result){
                if(result.length > 0){
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                    message.DEFAULT_MESSAGE.response.idade = result[0]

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

const excluirIdade = async function(id){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(id == null || isNaN(Number(id)) || id == '' || id == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST
        }else{
            let resultBuscarID = await buscarIdade(id)

            if(resultBuscarID.status){
                let result = await idadeDAO.deleteIdade(id)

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

const validarDados = async function(idade){
    let message = JSON.parse(JSON.stringify(config_message))

    if(idade == null || typeof(idade) != 'object'){
        message.ERROR_BAD_REQUEST.field = 'BODY invalido'
        return message.ERROR_BAD_REQUEST
    }

    let idadeApropriada = normalizarInteiro(idade.idade_apropriada)

    if(idadeApropriada == null){
        message.ERROR_BAD_REQUEST.field = 'IDADE_APROPRIADA invalida'
        return message.ERROR_BAD_REQUEST
    }else{
        idade.idade_apropriada = idadeApropriada
        return false
    }
}

module.exports = {
    inserirNovaIdade,
    atualizarIdade,
    listarIdades,
    buscarIdade,
    excluirIdade
}
