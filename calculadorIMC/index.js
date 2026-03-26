// OPCIONAL - importa funciones que son exportadas en el archivo utils.js
const misFunciones = require('./scripts/utils')

// importa modulos express y path
const express = require('express');
const path = require('path');

// crea instancia de la aplicación express
const app = express();

// OPCIONAL - definir puerto y variables/objetos requeridos
const PORT = process.env.port || 3000;
let transactionArr = []

app.use(express.json()); // Para parsear JSON en body

// Servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

app.get('/calcularIMC', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API REST que calcula el IMC o retorna el historial
app.post('/calcularIMC', (req, res) => {
  const { peso, estatura, accion } = req.body;

  // validacion extra
  if (!peso || !estatura || isNaN(accion) <= 0) {
    return res.status(400).json({ error: 'Datos inválidos' });
  }

  if (accion == "calcular"){
    const imc = misFunciones.obtenerIMC(peso,estatura);

    const newData = {peso, estatura, imc};

    transactionArr.unshift(newData);

    res.json({
        accion,
        peso,
        estatura,
        imc
    });
  }else{
    res.json({
        accion,
        info: transactionArr
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}/calcularIMC`);
});