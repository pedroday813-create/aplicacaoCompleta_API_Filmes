/********************************************************************************
 * Objetivo: Arquivo responsavel pela validacao, tratamento e manipulacao de dados para o CRUD de filmes
 * data: 17/04/2026
 * Autor: Pedro Rodrigues Cruz
 * versao: 1.0
 *********************************************************************************/

const config_message = require('../modulo/configMessages.js')
const filmeDAO = require('../../model/DAO/filme/filme.js')

//import de arquivos de controller
const controller_classificacao = require('../classificacao/controller_classificacao.js')



//==============================================================================     PRINCIPAL      =================================================================================


//funcao para inserir um novo filme
//  no banco de dados
const inserirNovoFilme = async function(filme, contentType) {

    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if (String(contentType).toUpperCase().includes('APPLICATION/JSON')) {

            //Se a validacao retornar um objeto, significa que houve um erro na validacao dos dados,
            //caso contrario, o valor retornado e false, e a insercao do filme pode ser realizada
            let validar = await validarDados(filme)

            if (validar) {
                return validar
            } else {
                let result = await filmeDAO.insertFilme(filme)

                if (result) { //201
                    filme.id = result
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message
                    message.DEFAULT_MESSAGE.response.filme = filme
                } else { //500
                    return message.ERROR_INTERNAL_SERVER_MODEL
                }

                return message.DEFAULT_MESSAGE
            }
        } else {
            return message.ERROR_CONTENT_TYPE //415
        }

    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_SERVER_CONTROLLER //500
    }
}

//funcao para atualizar um filme
const atualizarFilme = async function(filme, id, contentType) {
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if (String(contentType).toUpperCase().includes('APPLICATION/JSON')){
            let resultBuscarID = await buscarFilme(id)  
            
        if(resultBuscarID.status){
            let validar = await validarDados(filme)

            //validacao de campos obrigatorios par a atualização
            if(!validar){
                //ADiciona o atributo ID do filme no JSON para ser enviado ao DAO
                filme.id = id

                //chama a funcao do DAO para atualizar o filme 
                let result = await filmeDAO.updateFilme(filme)

                if(result){
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_UPDATED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_UPDATED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_UPDATED_ITEM.message

                    return message.DEFAULT_MESSAGE //200
                }else{
                    return message.ERROR_INTERNAL_SERVER_MODEL //500
                }
            }else{
                return validar //400
            }

        }else{
            return resultBuscarID //400 ou 404 ou 500
        }
    

        }else{
            return message.ERROR_CONTENT_TYPE //415
        }
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_SERVER_CONTROLLER //500
    }
}

//funcao para retornar todos os filmes
const listarFilmes = async function() {
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        //chama a funcao do DAO para retornar a lista de todos os filmes
        let result = await filmeDAO.selectAllFilme()

        //validacao para verificar se o DAO conseguiu processar os dados
        if(result){

            //validacao para verificar se existe conteudo no array
            if(result.length > 0){

                //recorre o array de filmes para normalizar os dados e retornar a resposta padronizada
                for(filme of result){
                    let resultClassificacao = await controller_classificacao.buscarClassificacao(filme.id.classificacao)

                    if(resultClassificacao.status){
                        filme.classificacao = classificacao.response.classificacao
                    }

                }

                message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                message.DEFAULT_MESSAGE.response.filmes = result

                return message.DEFAULT_MESSAGE //200
            }else{
                return message.ERROR_NOT_FOUND //404
            }
        }else{
            return message.ERROR_INTERNAL_SERVER_MODEL //500 (model)
        }

    } catch (error) {
        return message.ERROR_INTERNAL_SERVER_CONTROLLER //500 (controller)
    }

}

//funcao para buscar um filme pelo id
const buscarFilme = async function(id){
    //cria uma copia da mensagem padrao para manipular os dados e retornar a resposta
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        //validacao para garantir que o ID seja valido
        if(id == null || isNaN(Number(id)) || id == '' || id == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST //400
        }else{
            let result = await filmeDAO.selectByIdFilme(id)

            if(result){
                if(result.length > 0){
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_RESPONSE.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_RESPONSE.status_code
                    message.DEFAULT_MESSAGE.response.filme = result[0]
                    
                    return message.DEFAULT_MESSAGE //200
                }else{
                    return message.ERROR_NOT_FOUND //404
                }
            }else{
                return message.ERROR_INTERNAL_SERVER_MODEL //500 (model)
            }

        }
    } catch (error) {
        return message.ERROR_INTERNAL_SERVER_CONTROLLER //500 (controller)
    }

}

//funcao para excluir um filme
const excluirFilme = async function(id){
    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if(id == null || isNaN(Number(id)) || id == '' || id == undefined){
            message.ERROR_BAD_REQUEST.field = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST //400
        }else{
            let resultBuscarID = await buscarFilme(id)

            if(resultBuscarID.status){
                let result = await filmeDAO.deleteFilme(id)

                if(result){
                    message.DEFAULT_MESSAGE.status = message.SUCCESS_DELETED_ITEM.status
                    message.DEFAULT_MESSAGE.status_code = message.SUCCESS_DELETED_ITEM.status_code
                    message.DEFAULT_MESSAGE.message = message.SUCCESS_DELETED_ITEM.message

                    return message.DEFAULT_MESSAGE //200
                }else{
                    return message.ERROR_INTERNAL_SERVER_MODEL //500
                }
            }else{
                return resultBuscarID //400 ou 404 ou 500
            }
        }
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_SERVER_CONTROLLER //500
    }

}

//funcao para validar todos os dados de filme (obrigatorio, tipo de dado, limite de caracteres)
const validarDados = async function(filme) {

    let message = JSON.parse(JSON.stringify(config_message))
    let nome = normalizarTexto(obterValorCampo(filme, ['nome']))
    let dataLancamento = normalizarDataLancamento(obterValorCampo(filme, ['data_lancamento', 'datalancamento', 'dataLancamento']))
    let duracao = normalizarDuracao(obterValorCampo(filme, ['duracao', 'duração']))
    let sinopse = normalizarTexto(obterValorCampo(filme, ['sinopse', 'snopse']))
    let avaliacaoBruta = obterValorCampo(filme, ['avaliacao', 'avaliação'])
    let avaliacao = normalizarDecimal(avaliacaoBruta, 1, 2)
    let valor = normalizarDecimal(obterValorCampo(filme, ['valor']), 3, 2)
    let capaBruta = obterValorCampo(filme, ['capa'])
    let capa = normalizarTexto(capaBruta)

    if (nome == null || nome.length > 80){
        message.ERROR_BAD_REQUEST.field = 'nome invalido'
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


        //validao para FK da classificacao
    }else if((filme.id.classificacao == null || filme.id.classificacao == undefined || filme.id.classificacao == '' || isNaN(Number(filme.id.classificacao))) && campoFoiInformado(filme.id.classificacao)){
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
        return false
    }
}


module.exports = {
    inserirNovoFilme,
    atualizarFilme,
    listarFilmes,
    buscarFilme,
    excluirFilme,
}
