const express = require("express");
const app = express();
const PORT = 3000;

const cardapio = [
  { id: 1, nome: "Bowl de Quinoa com Frango", preco: 28.9 },
  { id: 2, nome: "Wrap Integral de Atum", preco: 24.5 },
  { id: 3, nome: "Salada Caesar Fitness", preco: 22.0 },
  { id: 4, nome: "Suco Verde Detox", preco: 12.0 },
  { id: 5, nome: "Açaí Proteico 500ml", preco: 19.9 },
];

app.get("/", (req, res) => {
  res.json({
    empresa: "FastBite",
    slogan: "Comida saudável, entrega rápida!",
    localizacao: "Florianópolis, SC",
    status: "online",
    totalItens: cardapio.length,
  });
});

app.get("/cardapio", (req, res) => {
  res.json({ cardapio });
});

app.get("/pedido/:id", (req, res) => {
  const item = cardapio.find((i) => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ erro: "Item não encontrado" });
  res.json({ pedido: item, estimativa: "25-35 min" });
});

app.listen(PORT, () => {
  console.log(`FastBite API rodando na porta ${PORT}`);
});