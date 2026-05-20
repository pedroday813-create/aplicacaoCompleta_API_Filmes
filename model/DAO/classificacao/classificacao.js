/******************************************************************************************
 * Objetivo: Arquivo responsavel pelo CRUD no Banco de dados MySQL na tabela classificacao
 * data: 20/05/2026
 * Autor: Pedro Rodrigues Cruz
 * Versao: 1.0
 **********************************************************************************************/

const knex = require('knex')
const knexconfig = require('../../database_config_knex/knexFile.js')

const knexConex = knex(knexconfig.development)

const insertClassificacao = async function(classificacao){
    try {
        let dadosClassificacao = {
            nota: classificacao.nota
        }

        let result = await knexConex('tbl_classificacao').insert(dadosClassificacao)

        if(result)
            return result[0]
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const updateClassificacao = async function(classificacao){
    try {
        let result = await knexConex('tbl_classificacao')
            .where('id', classificacao.id)
            .update({
                nota: classificacao.nota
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

const selectAllClassificacao = async function(){
    try {
        let result = await knexConex('tbl_classificacao').select('*').orderBy('id', 'desc')

        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const selectByIdClassificacao = async function(id){
    try {
        let result = await knexConex('tbl_classificacao').select('*').where('id', id)

        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const deleteClassificacao = async function(id){
    try {
        let result = await knexConex('tbl_classificacao').where('id', id).delete()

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
    insertClassificacao,
    updateClassificacao,
    selectAllClassificacao,
    selectByIdClassificacao,
    deleteClassificacao
}
