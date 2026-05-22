#Cria database do projeto filmes
create database db_filmes_20261_a;

#Ativa o uso do database de filmes
use db_filmes_20261_a;


#Cria a tabela
create table tbl_filme (
	id int not null primary key auto_increment,
    nome varchar(80) not null,
    data_lancamento date not null,
    dutacao time not null,
    snopse text not null,
    avaliacao decimal(3,2) default null,
    valor decimal(5,2) not null default 0,
    capa varchar(255)
);


show tables;

#inserir dados
insert into tbl_filme (	nome, 
						data_lancamento, 
						dutacao, 
                        snopse, 
                        avaliacao, 
                        valor, 
                        capa
                        )
values ('Super Mario Galaxy: O filme', 
		'2026-04-02', 
        '01:39:00', 
        'uma aventura de um personagem embusca de uma princesa com varios desafios ao longo do caminho', 
        '3', 
        '50.70', 
        'https://br.web.img3.acsta.net/img/5b/ea/5bea1aeac3323aeaaf82449a34fafbbf.jpg'
        );
        
        
        
        
insert into tbl_filme (	
					nome, 
					data_lancamento, 
					dutacao, 
					snopse, 
					avaliacao, 
					valor, 
					capa
					)
			values (
					'${filme.nome}', 
					'${filme.data_lancamento}', 
					'${filme.dutacao}', 
					'${filme.snopse}', 
					'${filme.avaliacao}', 
					'${filme.valor}', 
					'${filme.capa}'
);



delete from tbl_filme where id > 0;

update tbl_filme set 
	nome = 'filme 02',
    data_lancamento = '2000-01-01',
    dutacao = '02:00',
	snopse = 'Testando o update no banco de dados',
	avaliacao = '2',
    valor = '10',
    capa = 'teste capa'
    where id = 2;
    
    
show tables;
desc tbl_filme;

DESCRIBE tbl_filme;

SELECT * FROM tbl_filme;

select * from tbl_filme order by id desc;

#INSERT
#EXEMPLO INSERR UNICO
insert into tbl_filme (nome, data_lancamento, dutacao, snopse, avaliacao, valor, capa)
values(
'Filme 0705',
'2026-05-07',
'01:05:10',
'Teste',
'3',
'51.25',
'http://imagem.jpg'
);

#EXEMPLO DE INSERT COM MULTIPLOS VALORES
insert into tbl_filme (nome, data_lancamento, dutacao, snopse, avaliacao, valor, capa)
values(
'Filme 02',
'2026-05-07',
'01:05:10',
'Teste',
'3',
'51.25',
'http://imagem.jpg'
),
(
'Filme 03',
'2026-05-07',
'01:05:10',
'Teste',
'3',
'51.25',
'http://imagem.jpg'
),
(
'Filme 04',
'2026-05-07',
'01:05:10',
'Teste',
'3',
'51.25',
'http://imagem.jpg'
);

#UPDATE
update tbl_filme set nome = 'novo filme no banco' where id = 10;

update tbl_filme set valor = '10' where avaliacao < '3';



#DELETE
delete from tbl_filme where id = 10;


#SELECT
#retorna todas as colunas da tabela
select * from tbl_filme;
select tbl_filme.* from tbl_filme;

#retornar colunas expecificas
select id, nome, snopse from tbl_filme;
select tbl_filme, tbl_filme.snopse from tbl_filme;


#CRIAR COLUNAS OU TABELAS RENOMEADAS VIRTUALMENTE (ALIAS)
select tbl_filme.nome  as nome_filme, tbl_filme.snopse as descricao_filme
from tbl_filme;

#ERRADO (tf)
select tf.nome, tf.snopse
	from tbm_filme as tf;


#ORDENDANDO O RESULTADO DE UMA TABELA
#crescente
select * from tbl_filme order by nome;

#decresente
select * from tbl_filme order by nome asc;
select * from tbl_filme order by nome, data_lancamento;

select * from tbl_filme order by id desc;


#Operadores Lógico
#And, OR, Not
select * from tbl_filme;
select * from tbl_filme where data_lancamento >= '2000-01-01' and data_lancamento <= '2010-12-31';

select * from tbl_filme where duracao >= '02:00' or data_lancamento >= '2020-12-31';


select * from tbl_filme where not id = 32;

#EXISTE UMA ORDEM DE EXECUCAO MISTURANDO OPERADORES
# 1. ()
# 2. Not
# 3. AND
# 4. OR




#UTILIZACAO DO LIKE

#Igualdade
select * from tbl_filme where nome like  'filme 02';

#Tudo que inicia com a palavra
select * from tbl_filme where nome like  '02%';

#Tudo que termina com a palavra
select * from tbl_filme where nome like  '%02';

#qual quer parte da escrita 
select * from tbl_filme where nome like  '%02%';
       
       
       
select * from tbl_filme;
select * from tbl_filme where id in (11,13);

select * from tbl_filme where id not in (11,13);

#Recursos para manipular Strings
#Retorna a quantidade de caracters
select nome, length(nome) as qtde_letras from tbl_filme;

#contatenar dados em uma coluna
select nome, concat('FILME: ', nome) as nome_filme,
concat('O filme, ', nome, ' é bem legal...') as nome_filme_2
 from tbl_filme;

#ucase() Maisculo
#lcase() Minusculo
select nome, ucase(nome) as node_maiusculo, lcase(nome) as nome_minusculo
from tbl_filme;
       
select substr(nome, 1, 2) from tbl_filme;

#Retorna um pedaço da sua String com base na sua posição
select snopse, concat(substr(snopse, 1, 10), '...') from tbl_filme;
       
select * from tbl_filme limit 2;
select * from tbl_filme order by nome asc limit 3;
select * from tbl_filme where avaliacao >= 3 limit 1;

select * from tbl_filme where avaliacao >= 3 limit 1;
       
#contar registro
select count(*) as qtde from tbl_filme;

#minimo
select min(avaliacao)as menor_avaliacao from tbl_filme;
 
#maximo
select max(avaliacao)as menor_avaliacao from tbl_filme;
       
       
#media
select nome, avg (avaliacao)as media from tbl_filme;

select sum(valor) as total from tbl_filme;

select concat('R$ ', sum(valor)) as total from tbl_filme;
       
       
       

create table tbl_categoria (
	id int not null primary key auto_increment,
    nome varchar(20) not null,
    quantidade int not null
);

create table tbl_classificacao (
	id int not null primary key auto_increment,
    nota int
);

alter table tbl_filme
	add column id_classificacao int,
    add constraint fk_filme_classificacao
		foreign key (id_classificacao)
        references tbl_classificacao(id);

create table tbl_idade (
id int not null primary key auto_increment,
idade_apropriada int not null
);
       
create table tbl_ator (
id int not null primary key auto_increment,
nome varchar(15) not null,
experiencia int
);

create table tbl_elenco (
id int not null primary key auto_increment,
nome varchar(100)
);

create table tbl_filme_ator (
	id int not null primary key auto_increment,
    id_filme int not null,
    id_ator int not null,
    constraint fk_filme_ator_filme
		foreign key (id_filme)
        references tbl_filme(id),
    constraint fk_filme_ator_ator
		foreign key (id_ator)
        references tbl_ator(id)
);
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       use db_filmes_20261_a;
   
