/******************************************************************************************
 * Objetivo: Arquivo responsavel pelo CRUD no Banco de dados MySQL na tabela elenco
 * data: 20/05/2026
 * Autor: Pedro Rodrigues Cruz
 * Versao: 1.0
 **********************************************************************************************/

const knex = require('knex')
const knexconfig = require('../../database_config_knex/knexFile.js')

const knexConex = knex(knexconfig.development)

const insertElenco = async function(elenco){
    try {
        let dadosElenco = {
            nome: elenco.nome
        }

        let result = await knexConex('tbl_elenco').insert(dadosElenco)

        if(result)
            return result[0]
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const updateElenco = async function(elenco){
    try {
        let result = await knexConex('tbl_elenco')
            .where('id', elenco.id)
            .update({
                nome: elenco.nome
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

const selectAllElenco = async function(){
    try {
        let result = await knexConex('tbl_elenco').select('*').orderBy('id', 'desc')

        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const selectByIdElenco = async function(id){
    try {
        let result = await knexConex('tbl_elenco').select('*').where('id', id)

        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const deleteElenco = async function(id){
    try {
        let result = await knexConex('tbl_elenco').where('id', id).delete()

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
    insertElenco,
    updateElenco,
    selectAllElenco,
    selectByIdElenco,
    deleteElenco
}
