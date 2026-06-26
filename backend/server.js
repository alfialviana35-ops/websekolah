import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get('/api/school', (req, res) => {
  res.json({
    name: 'SMA Negeri 1 Cerdas',
    tagline: 'Menjadi sekolah unggul berkarakter global',
    address: 'Jl. Pendidikan No. 10, Bandung',
    phone: '(022) 1234-5678',
    email: 'info@smancerdas.sch.id'
  });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
