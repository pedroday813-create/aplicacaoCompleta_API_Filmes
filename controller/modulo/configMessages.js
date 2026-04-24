/*******************************************************************************************
 * Objetivo: Arquivo responsavel pela configuração e padronização das mensagens da API
 * data: 17/04/2026
 * Autor: Pedro Rodrigues Cruz
 * versao: 1.0
 *******************************************************************************************/


//Padronização de cabeçario para retorno dos EndPoints da APi
const DEFAUT_MESSAGE = {
    api_description: 'API íra gerenciar o controle de filmes',
    development: 'Desenvolvido por Pedro Rodrigues Cruz',
    version: '1.0.4.26',
    status: Boolean,
    status_code: Number,
    response: {}
}

//mensagens de erro da API
const ERROR_BAD_REQUEST = {
    status: false,
    status_code: 400,
    message: 'Os dados enviados na requisição não estao corretos.'
}

const ERROR_INTERNAL_SERVER_MODEL = {
    status: false,
    status_code: 500,
    message: 'Não foi possivel precessar a requisição por conta de erro na API [ERRO NA MODELAGEM DE DADOS].'
}

const ERROR_CONTENT_TYPE = {
    status: false,
    status_code: 415,
    message: 'O tipo de conteúdo enviado na requisição não é suportado pela API, Apenas Json é permitido.'
}

const ERROR_INTERNAL_SERVER_CONTROLLER = {
    status: false,
    status_code: 500,
    message: 'Não foi possivel precessar a requisição por conta de erro na API [ERRO NA CONTROLLER].'
}

const ERROR_NOT_FOUND = {
    status: false,
    status_code: 404,
    message: 'nao foi encontrado nenhum dado para retorno'
}

//MENSAGEM DE SUCESSO
const SUCESS_CREATED_ITEM = {
    status: true,
    status_code: 201,
    message: 'Registro inserido com secesso.'
}

const SUCESS_RESPONSE = {
    status: true,
    status_code: 200
}


module.exports = {
    DEFAUT_MESSAGE,
    ERROR_BAD_REQUEST,
    SUCESS_CREATED_ITEM,
    ERROR_INTERNAL_SERVER_MODEL,
    ERROR_CONTENT_TYPE,
    ERROR_INTERNAL_SERVER_CONTROLLER,
    ERROR_NOT_FOUND,
    SUCESS_RESPONSE
}