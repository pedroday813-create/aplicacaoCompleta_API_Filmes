/********************************************************************************
 * Objetivo: Arquivo responsavel pela validacao, tratamento e manipulacao de dados para o CRUD de classificacoes
 * data: 20/05/2026
 * Autor: Pedro Rodrigues Cruz
 * versao: 1.0
 *********************************************************************************/

const config_message = require('../modulo/configMessages.js')
const classificacaoDAO = require('../../model/DAO/classificacao/classificacao.js')

const campoFoiInformado = function(valor){
    if(valor == null || valor == undefined)
        return false

    if(typeof(valor) == 'string' && valor.trim() == '')
        return false

    return true
}

const normalizarInteiro = function(valor, obrigatorio = true){
    if(!campoFoiInformado(valor))
        return obrigatorio ? null : undefined

    let valorTexto = String(valor).trim()

    if(!/^\d+$/.test(valorTexto))
        return null

    return Number(valorTexto)
}

const inserirNovaClassificacao = async function(classificacao, contentType){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(String(contentType).toUpperCase().includes('APPLICATION/JSON')){
            let validar = await validarDados(classificacao)

            if(validar){
                return validar
            }else{
                let result = await classificacaoDAO.insertClassificacao(classificacao)

                if(result){
                    classificacao.id = result
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message
                    message.DEFAULT_MESSAGE.response.classificacao = classificacao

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

const atualizarClassificacao = async function(classificacao, id, contentType){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(String(contentType).toUpperCase().includes('APPLICATION/JSON')){
            let resultBuscarID = await buscarClassificacao(id)

            if(resultBuscarID.status){
                let validar = await validarDados(classificacao)

                if(!validar){
                    classificacao.id = id

                    let result = await classificacaoDAO.updateClassificacao(classificacao)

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

const listarClassificacoes = async function(){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        let result = await classificacaoDAO.selectAllClassificacao()

        if(result){
            if(result.length > 0){
                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.classificacoes = result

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

const buscarClassificacao = async function(id){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(id == null || isNaN(Number(id)) || id == '' || id == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST
        }else{
            let result = await classificacaoDAO.selectByIdClassificacao(id)

            if(result){
                if(result.length > 0){
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                    message.DEFAULT_MESSAGE.response.classificacao = result[0]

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

const excluirClassificacao = async function(id){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(id == null || isNaN(Number(id)) || id == '' || id == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST
        }else{
            let resultBuscarID = await buscarClassificacao(id)

            if(resultBuscarID.status){
                let result = await classificacaoDAO.deleteClassificacao(id)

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

const validarDados = async function(classificacao){
    let message = JSON.parse(JSON.stringify(config_message))

    if(classificacao == null || typeof(classificacao) != 'object'){
        message.ERROR_BAD_REQUEST.field = 'BODY invalido'
        return message.ERROR_BAD_REQUEST
    }

    let nota = normalizarInteiro(classificacao.nota, false)

    if(nota == null){
        message.ERROR_BAD_REQUEST.field = 'NOTA invalida'
        return message.ERROR_BAD_REQUEST
    }else{
        classificacao.nota = nota == undefined ? null : nota
        return false
    }
}

module.exports = {
    inserirNovaClassificacao,
    atualizarClassificacao,
    listarClassificacoes,
    buscarClassificacao,
    excluirClassificacao
}
