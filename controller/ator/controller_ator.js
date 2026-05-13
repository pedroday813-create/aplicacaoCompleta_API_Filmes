const config_message = require('../modulo/configMessages.js')
const modelAtor = require('../../model/DAO/ator/ator.js')

const inserirNovoAtor = async function(dados, contentType) {

        let message = JSON.parse(JSON.stringify(config_message))

        try {
            if (String(contentType).toUpperCase().includes('APLICATION/JSON')){

                let resultDados = await modelAtor.insertAtor(dados)

                if(resultDados){
                    return resultDados
                }else{
                    let result = await modelAtor.insertAtor(dados)

                    if(result){
                        FileSystem.id = result
                        message.DEFAULT_MESSAGE.status = message.SUCCESS_CREATED_ITEM.status
                        message.DEFAULT_MESSAGE.status_code = message.SUCCESS_CREATED_ITEM.status_code
                        message.DEFAULT_MESSAGE.message = message.SUCCESS_CREATED_ITEM.message
                        message.DEFAULT_MESSAGE.response.filme = filme
                    }else{
                        return message.DEFAULT_MESSAGE = {ERROR_INTERNAL_SERVER_CONTROLLER}
                    }

                    return message.DEFAULT_MESSAGE
                }
            }   else{
                return message.DEFAULT_MESSAGE = {ERROR_CONTENT_TYPE}
            }

            
        } catch (error) {
            console.log(error);
            return message.ERROR_INTERNAL_SERVER_CONTROLLER
        }
}


const atualizarAtor = async function(dados, contentType) {

    let atualizarAtor = JSON.parse(JSON.stringify(config_message))

    try {

        if (String(contentType).toUpperCase().includes('APPLICATION/JSON')) {

            let resultDados = await modelAtor.updateAtor(dados)

            if (resultDados) {

                atualizarAtor.DEFAULT_MESSAGE.status = atualizarAtor.SUCCESS_UPDATED_ITEM.status
                atualizarAtor.DEFAULT_MESSAGE.status_code = atualizarAtor.SUCCESS_UPDATED_ITEM.status_code
                atualizarAtor.DEFAULT_MESSAGE.message = atualizarAtor.SUCCESS_UPDATED_ITEM.message
                atualizarAtor.DEFAULT_MESSAGE.response = resultDados

                return atualizarAtor.DEFAULT_MESSAGE

            } else {

                return atualizarAtor.ERROR_INTERNAL_SERVER_CONTROLLER
            }

        } else {

            return atualizarAtor.ERROR_CONTENT_TYPE
        }

    } catch (error) {

        console.log(error)

        return atualizarAtor.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}