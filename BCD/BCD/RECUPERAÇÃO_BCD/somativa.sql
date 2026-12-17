--SOMATIVA 02 - BCD
--SISTEMA DE GERENCIAMENTO DE BIBLIOTECA.

--FASE 1- CRIAÇÃO E ESTRUTURA

CREATE DATABASE  bliblioteca_som2julia;
use bliblioteca_som2julia;


-- 2 tabela usuario
CREATE TABLE usuario (
    id_usuario INT auto_increment primary key,
    nome VARCHAR(100) not null,
    email VARCHAR(120) not null UNIQUE,
    telefone VARCHAR(20),
    ativo BOOLEAN DEFAULT true
);

--3. tabela livro
CREATE TABLE livro (
    id_livro INT AUTO_INCREMENT primary key,
    titulo VARCHAR(150) NOT NULL,
    editora VARCHAR(100),
    autor VARCHAR(120) NOT NULL,
    isbn CHAR(13) NOT NULL UNIQUE,
    ano_publicacao INT,
    quantidade_disponivel INT DEFAULT 0,
    
);
-- 4. tabela emprestimo
CREATE TABLE emprestimo (
    id_emprestimo INT AUTO INCREMENT PRIMARY KEY,
    data emprestimo DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_devolucao DATE NULL,
    data_prevista DATE NOT NULL,
    status_emprestimo VARCHAR(20) DEFAULT 'ABERTO' CHECK (status_emprestimo IN('ABERTO', 'DEVOLVIDO','ATRASADO')),
    id_usuario INT NOT NULL,
    id_livro INT NOT NULL,
    CONSTRAINT fk_emprestimo_usuario FOREIGN KEY (id_usuario)
    REFERENCES USUARIO(id_usuario)
    ON DELETE REST
);

CREATE TABLE categorias (
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nome_categoria VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE autores (
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(60) NOT NULL,
    nacionalidade VARCHAR(50),
    data_nascimento DATE
);

--5. ALTER TABLE
ALTER TABLE LIVRO ADD COLUMN editora VARCHAR(100);

--FASE 2- MANIPULAÇÃO DE DADOS

--6. INSERT de usuários
INSERT INTO USUARIO (nome,email,telefone) VALUES
('Beatriz Barros','bea.barros@gmail.com','19987564379'),
('lorrane Santos','lorrane.sants@gmail.com','19987564835'),
('Julia Fernanda','Julia.fernanda@gmail.com',NULL),
('Adryan Costa','adryan.costa@gmail.com', '197846338518');

--7. INSERT  de livros
INSERT INTO LIVROS (titulo,autor,isbn, ano_publicacao, quantidade_disponivel,editora) VALUES
(' A cabeça do santo','Socorro Acioli')