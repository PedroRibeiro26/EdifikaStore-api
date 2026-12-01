const express = require('express');
const cors = require('cors');
const produtos = require('./produtos.json');

const app = express();
app.use(cors());
app.use('/img', express.static('img'));

app.get('/products', (req, res) => {
  const { q, category } = req.query;
  let lista = produtos;

  if (category) {
    lista = lista.filter(p => p.category === category);
  }
  if (q) {
    const termo = q.toLowerCase();
    lista = lista.filter(p =>
      p.title.toLowerCase().includes(termo) ||
      p.description.toLowerCase().includes(termo)
    );
  }

  res.json({ products: lista, total: lista.length });
});

app.get('/categories', (req, res) => {
  const categorias = [...new Set(produtos.map(p => p.category))];
  res.json(categorias);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));