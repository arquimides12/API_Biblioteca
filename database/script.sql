CREATE TABLE autor (
id serial PRIMARY KEY,
nombre text,
nacionalidad text
);

Create table genero (
id serial PRIMARY KEY,
nombre text,
descripcion text
);

Create table libro (
id serial PRIMARY KEY,
titulo text,
editorial text,
id_autor int,
id_genro int,
FOREIGN key (id_autor) references autor (id)
FOREIGN key (id_genero) references genero (id)
);