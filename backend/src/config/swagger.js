// backend/config/swagger.js
const swaggerUi = require("swagger-ui-express");
const fs = require("fs");
const path = require("path");

function loadSwaggerDocs() {
const baseDoc = {
    openapi: "3.0.0",
    info: {
        title: "Smart Appointment Scheduling API",
        version: "1.0.0",
        description: "API documentation for Smart Appointment Scheduling System"
    },
    servers: [{ url: "http://localhost:4000/api" }],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT"
            }
        }
    },
    security: [
        {
            bearerAuth: []
        }
    ],
    paths: {}
};

  // Load each config file (user.js, appointment.js, etc.)
  const configs = ["user.js", "appointment.js"];
  configs.forEach(file => {
    const filePath = path.join(__dirname, file);
    const rawData = fs.readFileSync(filePath, "utf8");
    const doc = JSON.parse(rawData);
    Object.assign(baseDoc.paths, doc.paths);
  });

  return baseDoc;
}

function swaggerDocs(app) {
  const swaggerDocument = loadSwaggerDocs();
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
}

module.exports = swaggerDocs;
