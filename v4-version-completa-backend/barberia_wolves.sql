/*
    Sistema de Barberia Wolves.
    Base de datos
*/

drop database if exists barberia_wolves;
create database barberia_wolves;
use barberia_wolves;

create table rol(
    id_rol_pk int auto_increment primary key,                                         -- llave primaria del rol
    historial varchar(50) not null,                                                   -- historial del rol
    horario varchar(50) not null,                                                     -- horario del rol
    tipo_rol varchar(50) not null                                                     -- tipo de rol
) engine=innodb;

create table usuario(
    cedula_usu_pk int auto_increment primary key,                                     -- llave primaria del usuario
    nom_usu varchar(50) not null,                                                     -- nombre del usuario
    ape_usu varchar(50) not null,                                                     -- apellido del usuario
    tel_usu varchar(50) not null,                                                     -- telefono del usuario
    cor_usu varchar(50) not null,                                                     -- correo del usuario
    id_rol_fk int not null,                                                           -- llave foranea del rol
    constraint fk_usuario_rol_p2 foreign key(id_rol_fk)
        references rol(id_rol_pk) on delete restrict on update cascade
) engine=innodb;

create table servicio(
    cod_ser_pk int auto_increment primary key,                                        -- llave primaria del servicio
    nom_ser varchar(50) not null,                                                     -- nombre del servicio
    prec_ser int not null                                                             -- precio del servicio
) engine=innodb;

create table cita(
    id_cita_pk int auto_increment primary key,                                        -- llave primaria de la cita
    fec_cita date not null,                                                           -- fecha de la cita
    hor_cita time not null,                                                           -- hora de la cita
    est_cita varchar(50) not null,                                                    -- estado de la cita
    prec_cita int not null,                                                           -- precio de la cita
    cod_ser_fk int not null,                                                          -- llave foranea del servicio
    id_rol_fk int not null,                                                           -- llave foranea del rol
    constraint fk_cita_servicio_p2 foreign key(cod_ser_fk)
        references servicio(cod_ser_pk) on delete restrict on update cascade,
    constraint fk_cita_rol_p2 foreign key(id_rol_fk)
        references rol(id_rol_pk) on delete restrict on update cascade
) engine=innodb;

create table pago(
    id_pago_pk int auto_increment primary key,                                        -- llave primaria del pago
    fec_pago date not null,                                                           -- fecha del pago
    hor_pago time not null,                                                           -- hora del pago
    cant_pago int not null,                                                           -- cantidad del pago
    met_pago varchar(50) not null,                                                    -- metodo de pago
    id_cita_fk int not null,                                                          -- llave foranea de la cita
    constraint fk_pago_cita_p2 foreign key(id_cita_fk)
        references cita(id_cita_pk) on delete restrict on update cascade
) engine=innodb;

create table factura(
    id_factura_pk int auto_increment primary key,                                     -- llave primaria de la factura
    fec_factura date not null,                                                        -- fecha de la factura
    hor_factura time not null,                                                        -- hora de la factura
    id_pago_fk int not null,                                                          -- llave foranea del pago
    constraint fk_factura_pago_p2 foreign key(id_pago_fk)
        references pago(id_pago_pk) on delete restrict on update cascade
) engine=innodb;
