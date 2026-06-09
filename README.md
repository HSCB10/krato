# ⚡ Krato

> Sistema de gestión de inventario empresarial con roles, JWT y API REST documentada.

![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.3.5-6DB33F?style=for-the-badge&logo=spring-boot)
![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=JSON%20web%20tokens)

## 🚀 Descripción

Krato es un sistema backend de gestión de inventario construido con Spring Boot. Permite controlar productos, categorías, movimientos de stock y usuarios con diferentes niveles de acceso.

## ✨ Features

- 🔐 *Autenticación JWT* — Login seguro con tokens
- 👥 *3 roles de usuario* — ADMIN, MANAGER, EMPLEADO
- 📦 *Gestión de productos* — CRUD completo con SKU, precio y stock mínimo
- 🏷️ *Categorías* — Organización de productos
- 📊 *Movimientos de inventario* — Entradas, salidas y ajustes con historial
- ⚠️ *Alertas de stock bajo* — Productos bajo el mínimo configurado
- 📈 *Dashboard stats* — Métricas generales del inventario
- 📝 *Swagger UI* — API completamente documentada e interactiva

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Spring Boot 3.3.5 |
| Language | Java 21 |
| Security | Spring Security + JWT |
| Database | MySQL 8 + JPA/Hibernate |
| Documentation | Swagger / OpenAPI 3 |
| Build | Maven |

## 📁 Estructura

backend/src/main/java/com/krato/
├── config/          # Security config, CORS
├── controller/      # REST endpoints
├── dto/             # Request/Response objects
├── entity/          # JPA entities
├── enums/           # Role, MovementType
├── repository/      # JPA repositories
├── security/        # JWT filter, UserDetailsService
└── service/         # Business logic

## 🏃 Correr el proyecto

```bash
# Requisitos: Java 21, MySQL 8, Maven

# 1. Crear base de datos
mysql -u root -p -e "CREATE DATABASE krato_db;"

# 2. Configurar credenciales en
# src/main/resources/application.properties

# 3. Correr
mvn spring-boot:run

Documentación completa: http://localhost:8080/swagger-ui.html

🗺️ Roadmap

	•	Backend Spring Boot completo
	•	Auth JWT con roles
	•	CRUD productos y categorías
	•	Sistema de movimientos
	•	Swagger documentado
	•	Frontend React + TypeScript
	•	Dashboard con gráficas
	•	Docker compose
	•	Deploy en Railway/Render

👨‍💻 Autor

Steven Cuesta — @HSCB10

Estudiante de Análisis y Desarrollo de Software — SENA, Medellín 🇨🇴