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
        