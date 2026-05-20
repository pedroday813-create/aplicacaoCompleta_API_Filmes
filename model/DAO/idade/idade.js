/******************************************************************************************
 * Objetivo: Arquivo responsavel pelo CRUD no Banco de dados MySQL na tabela idade
 * data: 20/05/2026
 * Autor: Pedro Rodrigues Cruz
 * Versao: 1.0
 **********************************************************************************************/

const knex = require('knex')
const knexconfig = require('../../database_config_knex/knexFile.js')

const knexConex = knex(knexconfig.development)

const insertIdade = async function(idade){
    try {
        let dadosIdade = {
            idade_apropriada: idade.idade_apropriada
        }

        let result = await knexConex('tbl_idade').insert(dadosIdade)

        if(result)
            return result[0]
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const updateIdade = async function(idade){
    try {
        let result = await knexConex('tbl_idade')
            .where('id', idade.id)
            .update({
                idade_apropriada: idade.idade_apropriada
            })

        if(result > 0)
            return true
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const selectAllIdade = async function(){
    try {
        let result = await knexConex('tbl_idade').select('*').orderBy('id', 'desc')

        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const selectByIdIdade = async function(id){
    try {
        let result = await knexConex('tbl_idade').select('*').where('id', id)

        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const deleteIdade = async function(id){
    try {
        let result = await knexConex('tbl_idade').where('id', id).delete()

        if(result > 0)
            return true
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

module.exports = {
    insertIdade,
    updateIdade,
    selectAllIdade,
    selectByIdIdade,
    deleteIdade
}
