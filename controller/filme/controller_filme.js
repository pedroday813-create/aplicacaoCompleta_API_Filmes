/********************************************************************************
 * Objetivo: Arquivo respnsavel pela validacao, tratamento e manipulacao de dados para o CRUD de filmes
 * data: 17/04/2026
 * Autor: Pedro Rodrigues Cruz
 * versao: 1.0
 *********************************************************************************/

const config_message = require('../modulo/configMessages.js')
const filmeDAO = require('../../model/DAO/filme/filme.js')

const obterValorCampo = function(dados, listaCampos){
    if(dados == null || typeof(dados) != 'object'){
        return undefined
    }

    for(let item of listaCampos){
        let chaveEncontrada = Object.keys(dados).find(function(chave){
            return String(chave).toLowerCase() == String(item).toLowerCase()
        })

        if(chaveEncontrada != undefined){
            return dados[chaveEncontrada]
        }
    }

    return undefined
}

const campoFoiInformado = function(valor){
    if(valor == null || valor == undefined){
        return false
    }

    if(typeof(valor) == 'string' && valor.trim() == ''){
        return false
    }

    return true
}

const normalizarTexto = function(valor){
    if(!campoFoiInformado(valor)){
        return null
    }

    return String(valor).trim()
}

const normalizarDataLancamento = function(dataLancamento){
    let dataTexto = normalizarTexto(dataLancamento)

    if(dataTexto == null){
        return null
    }

    if(/^\d{2}\/\d{2}\/\d{4}$/.test(dataTexto)){
        let partesData = dataTexto.split('/')
        dataTexto = `${partesData[2]}-${partesData[1]}-${partesData[0]}`
    }

    if(!/^\d{4}-\d{2}-\d{2}$/.test(dataTexto)){
        return null
    }

    let [ano, mes, dia] = dataTexto.split('-').map(Number)
    let dataObjeto = new Date(Date.UTC(ano, mes - 1, dia))

    if(
        dataObjeto.getUTCFullYear() != ano ||
        dataObjeto.getUTCMonth() + 1 != mes ||
        dataObjeto.getUTCDate() != dia
    ){
        return null
    }

    return dataTexto
}

const normalizarDuracao = function(duracao){
    if(!campoFoiInformado(duracao)){
        return null
    }

    let duracaoTexto = String(duracao).trim()
    let hora = 0
    let minuto = 0
    let segundo = 0

    if(duracaoTexto == ''){
        return null
    }

    if(/^\d+$/.test(duracaoTexto)){
        hora = Number(duracaoTexto)
    }else if(/^\d{1,3}:\d{2}$/.test(duracaoTexto)){
        let partesDuracao = duracaoTexto.split(':')
        hora = Number(partesDuracao[0])
        minuto = Number(partesDuracao[1])
    }else if(/^\d{1,3}:\d{2}:\d{2}$/.test(duracaoTexto)){
        let partesDuracao = duracaoTexto.split(':')
        hora = Number(partesDuracao[0])
        minuto = Number(partesDuracao[1])
        segundo = Number(partesDuracao[2])
    }else{
        return null
    }

    if(hora > 838 || minuto > 59 || segundo > 59){
        return null
    }

    return `${String(hora).padStart(2, '0')}:${String(minuto).padStart(2, '0')}:${String(segundo).padStart(2, '0')}`
}

const normalizarDecimal = function(valor, maxInteiros, maxDecimais){
    if(!campoFoiInformado(valor)){
        return null
    }

    let valorTexto = String(valor).trim().replace(',', '.')

    if(!/^\d+(\.\d+)?$/.test(valorTexto)){
        return null
    }

    let partesValor = valorTexto.split('.')
    let parteInteira = partesValor[0]
    let parteDecimal = partesValor[1] || ''

    if(parteInteira.length > maxInteiros || parteDecimal.length > maxDecimais){
        return null
    }

    let numero = Number(valorTexto)

    if(isNaN(numero)){
        return null
    }

    return numero
}


//funcao para inserir um novo filme no banco de dados
const inserirNovoFilme = async function(filme, ContentType) {

    let message = JSON.parse(JSON.stringify(config_message))

    try {
        if (String(ContentType).toUpperCase().includes('APPLICATION/JSON')) {

            //Se a validacao retornar um objeto, significa que houve um erro na validacao dos dados,
            //caso contrario, o valor retornado e false, e a insercao do filme pode ser realizada
            let validar = await validarDados(filme)

            if (validar) {
                return validar
            } else {
                let result = await filmeDAO.insertFilme(filme)

                if (result) { //201
                    message.DEFAUT_MESSAGE.status = message.SUCESS_CREATED_ITEM.status
                    message.DEFAUT_MESSAGE.status_code = message.SUCESS_CREATED_ITEM.status_code
                    message.DEFAUT_MESSAGE.message = message.SUCESS_CREATED_ITEM.message
                } else { //500
                    return message.ERROR_INTERNAL_SERVER_MODEL
                }

                return message.DEFAUT_MESSAGE
            }
        } else {
            return message.ERROR_CONTENT_TYPE //415
        }

    } catch (error) {
        return message.ERROR_INTERNAL_SERVER_CONTROLLER //500
    }
}

//funcao para atualizar um filme
const atualizarFilme = async function() {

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
                message.DEFAUT_MESSAGE.status = message.SUCESS_RESPONSE.status
                message.DEFAUT_MESSAGE.status_code = message.SUCESS_RESPONSE.status_code
                message.DEFAUT_MESSAGE.response.filmes = result

                return message.DEFAUT_MESSAGE //200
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
            message.ERROR_BAD_REQUEST.fild = '[ID] Invalido'
            return message.ERROR_BAD_REQUEST //400
        }else{
            let result = await filmeDAO.selectByIdFilme(id)

            if(result){
                if(result.length > 0){
                    message.DEFAUT_MESSAGE.status = message.SUCESS_RESPONSE.status
                    message.DEFAUT_MESSAGE.status_code = message.SUCESS_RESPONSE.status_code
                    message.DEFAUT_MESSAGE.response.filme = result[0]
                    
                    return message.DEFAUT_MESSAGE //200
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
const excluirFilme = async function(){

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
        message.ERROR_BAD_REQUEST.fild = 'nome invalido'
        return message.ERROR_BAD_REQUEST

    }else if(dataLancamento == null){
        message.ERROR_BAD_REQUEST.fild = 'DATA_LANCAMENTO invalido'
        return message.ERROR_BAD_REQUEST
    
    }else if(duracao == null){
        message.ERROR_BAD_REQUEST.fild = 'DURACAO invalido'
        return message.ERROR_BAD_REQUEST
       
    }else if(sinopse == null){
        message.ERROR_BAD_REQUEST.fild = 'SINOPSE invalido'
        return message.ERROR_BAD_REQUEST
      
    }else if(campoFoiInformado(avaliacaoBruta) && avaliacao == null){
        message.ERROR_BAD_REQUEST.fild = 'AVALIACAO invalido'
        return message.ERROR_BAD_REQUEST

    }else if(valor == null){
        message.ERROR_BAD_REQUEST.fild = 'VALOR invalido'    
        return message.ERROR_BAD_REQUEST

    }else if(campoFoiInformado(capaBruta) && (capa == null || capa.length > 255)){
        message.ERROR_BAD_REQUEST.fild = 'CAPA invalido'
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
