require('dotenv').config();
const express = require('express'); // Servidor que libera el puerto
const cors = require('cors'); // Sistema de seguridad que permite el paso del api
const axios = require('axios'); // Facilitación de peticiones FETCH

const app = express();

app.use(cors());
app.use(express.json());

const hablarIA = async (mensaje) => {
  const response = await axios.post(
    process.env.AI_URL,
    {
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "Eres un asistente útil y respondes de forma clara y breve."
        },
        {
          role: "user",
          content: mensaje
        }
      ]
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.AI_API_KEY}`
      }
    }
  );

  return response.data.choices[0].message.content;
};

app.post("/chat", async (req, res) => {
  const { mensaje } = req.body;

  if (!mensaje) {
    return res.status(400).json({ error: "Mensaje requerido" });
  }

  try {
    const respuestaIA = await hablarIA(mensaje)
    res.json({ reply: respuestaIA })

  } catch (error) {
    console.error("Error al hablar con la IA:", error);
    res.status(500).json({ error: "Error al comunicarse con la IA" });
  }
});

app.listen(process.env.PORT, () => {
console.log(`Servidor corriendo en el puerto ${process.env.PORT} http://localhost:${process.env.PORT}`)
})
