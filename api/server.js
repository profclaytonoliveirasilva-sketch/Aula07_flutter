/*
const express = require('express'); // express = configura o caminho da API
const cors = require('cors'); // arquivo principal da construção da API
const userRoutes = require('./routes/userRoutes'); // lê a rota da API

const app = express();//consertar aqui

app.use(cors());

app.use(express.json()); // atinge as requisições HTTP

app.use('/usuarios',userRoutes); // atingir a tabela do banco

app.get('/',(req,res)=>{
    res.send('API Funcionando');
});

app.listen(3000,()=>
{
    console.log('Servidor rodando na porta 3000');
});*/
const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/usuarios', userRoutes);

app.get('/', (req,res)=>{
  res.send('API funcionando');
});

app.get('/usuarios', (req,res)=>{
  res.json({mensagem:"Rota funcionando"});
});

app.listen(3000,()=>{
  console.log('Servidor rodando na porta 3000');
});
