-- BANCO CADASTRO NO REACT 25/09

CREATE DATABASE escola;

USE escola;

CREATE TABLE alunos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE);

CREATE TABLE professores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE);

CREATE TABLE disciplinas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(120) NOT NULL);

CREATE TABLE notas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    aluno_id INT NOT NULL,
    disciplina_id INT NOT NULL,
    professor_id INT NOT NULL,
    nota DECIMAL(5,2) NOT NULL,
    data_avaliacao DATE DEFAULT (CURRENT_DATE),
    observacoes TEXT,
    CONSTRAINT fk_nota_aluno FOREIGN KEY (aluno_id) REFERENCES alunos(id),
    CONSTRAINT fk_nota_disc FOREIGN KEY (disciplina_id) REFERENCES disciplinas(id),
    CONSTRAINT fk_nota_prof FOREIGN KEY (professor_id) REFERENCES professores(id));

-- INSERTS

INSERT INTO alunos (nome, email) VALUES
('Ana Souza', 'ana@example.com'),
('Bruno Lima', 'bruno@example.com');

INSERT INTO professores (nome, email) VALUES
('Profa. Carla', 'carla@example.com'),
('Prof. Daniel', 'daniel@example.com');

INSERT INTO disciplinas (nome) VALUES
('Matemática'),
('Português'),
('História');

select * from alunos;
select * from professores;
select * from disciplinas;
