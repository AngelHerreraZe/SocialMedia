# 📱 Social Media API

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white) ![Sequelize](https://img.shields.io/badge/Sequelize-52B0E7?logo=sequelize&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white) ![JWT](https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white) ![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?logo=socketdotio&logoColor=white) ![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black) ![Swagger](https://img.shields.io/badge/Swagger-85EA2D?logo=swagger&logoColor=black)

Backend de una **red social**: usuarios, publicaciones con fotos y videos, likes en tiempo real, comentarios, seguidores y mensajes directos. Documentada con **Swagger**.

## ✨ Características

- **Usuarios**: registro con validaciones, login con **JWT**, foto de perfil, cuenta privada y **bloqueo** de usuarios.
- **Publicaciones** con hasta **10 fotos o videos** (Multer + **Firebase Storage**).
- **Likes en tiempo real** con **Socket.IO**.
- **Comentarios y respuestas** anidadas.
- **Seguidores / seguidos** y lista de **mejores amigos**.
- **Mensajes directos**: enviar, editar y eliminar.
- Correos transaccionales con **Nodemailer**.
- Seguridad: **Helmet**, **HPP**, **xss-clean**, **CORS** y **rate limiting**.
- Arquitectura en capas y manejo de errores con `AppError` + `catchAsync`.
- Migraciones y **seeders** con datos de prueba (Sequelize CLI).

## 📖 Documentación

Con el servidor corriendo: **`/api/v1/docs`** (Swagger UI).

## 🗄️ Modelo de datos

`users` · `posts` · `media_post` · `likes` · `comments` · `replys` · `followers` · `messages` · `block_users`

## 🚀 Cómo ejecutarlo

Requisitos: **Node 18+**, **PostgreSQL** y un proyecto de **Firebase** (Storage).

```bash
cp .env.template .env        # completa las variables
npm install
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
npm run start:dev
```

## 🔗 Relacionado

[socialmediafront](https://github.com/AngelHerreraZe/socialmediafront) — frontend en React que consume esta API.

---

## 👤 Autor

**Angel Herrera Zermeño** — Desarrollador de software
[GitHub @AngelHerreraZe](https://github.com/AngelHerreraZe)
