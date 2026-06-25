import express from "express";
import cors from "cors";
import { sequelize } from "./database.js";
import { Potion } from "./models/Potion.js";
import { seedPotions } from "./seed.js";

const app = express();
const PORT = 3000;

app.use(cors()); // necessário pois o frontend roda em outra origem/porta
app.use(express.json());

// GET /potions - lista todas as poções cadastradas
app.get("/potions", async (req, res) => {
  try {
    const potions = await Potion.findAll({ order: [["id", "ASC"]] });
    res.json(potions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar poções." });
  }
});

// POST /potions - cadastra uma nova poção
app.post("/potions", async (req, res) => {
  try {
    const { nome, descricao, imagem, preco } = req.body;

    if (!nome || !descricao || !imagem || preco === undefined || preco === "") {
      return res.status(400).json({
        error: "Campos obrigatórios: nome, descricao, imagem, preco.",
      });
    }

    if (isNaN(Number(preco)) || Number(preco) < 0) {
      return res.status(400).json({ error: "O preço deve ser um número válido." });
    }

    const novaPotion = await Potion.create({
      nome,
      descricao,
      imagem,
      preco: Number(preco),
    });

    res.status(201).json(novaPotion);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao cadastrar poção." });
  }
});

// DELETE /potions/:id - remove uma poção pelo id
app.delete("/potions/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Potion.destroy({ where: { id } });

    if (deleted === 0) {
      return res.status(404).json({ error: "Poção não encontrada." });
    }

    res.status(200).json({ message: "Poção removida com sucesso." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao remover poção." });
  }
});

async function start() {
  await sequelize.sync();
  await seedPotions();

  app.listen(PORT, () => {
    console.log(`"Poções e Soluções" rodando em http://localhost:${PORT}`);
  });
}

start();
