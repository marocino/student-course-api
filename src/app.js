const express = require('express');
const swaggerUi = require('swagger-ui-express');
// const swaggerJSDoc = require('swagger-jsdoc');
const studentsRoutes = require('./routes/students');
const coursesRoutes = require('./routes/courses');
// const swaggerDefinition = require('../swaggerDef');
const swaggerDocument = require('../swagger.json');
const storage = require('./services/storage');

const app = express();

// Middleware
app.use(express.json());

// Configuration Swagger
// const swaggerOptions = {
//   swaggerDefinition,
//   apis: ['./src/controllers/*.js'],
// };
// const swaggerSpec = swaggerJSDoc(swaggerOptions);

// Documentation Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
// Alternative avec génération automatique :
// app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Initialisation des données de test
storage.seed();

// Routes
app.use('/students', studentsRoutes);
app.use('/courses', coursesRoutes);

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Gestion des erreurs serveur
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Démarrage du serveur (seulement si exécuté directement)
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

module.exports = app;
