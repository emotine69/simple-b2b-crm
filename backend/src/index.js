const express = require('express');
const cors = require('cors');
require('dotenv').config();

const companyRoutes = require('./routes/company.routes');
const contactRoutes = require('./routes/contact.routes');
const interactionRoutes = require('./routes/interaction.routes');
const taskRoutes = require('./routes/task.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/companies', companyRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/interactions', interactionRoutes);
app.use('/api/tasks', taskRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Simple B2B CRM API is running' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;
