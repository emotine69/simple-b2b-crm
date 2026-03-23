const prisma = require('../prisma/client');

exports.getTasks = async (req, res) => {
  const { contactId, status } = req.query;
  try {
    let where = {};
    if (contactId) where.contactId = parseInt(contactId);
    if (status) where.status = status;
    
    const tasks = await prisma.task.findMany({
      where,
      include: { contact: { include: { company: true } } },
      orderBy: { dueDate: 'asc' }
    });
    res.json(tasks);
  } catch (error) { res.status(500).json({ error: 'Failed' }); }
};

exports.createTask = async (req, res) => {
  try {
    const task = await prisma.task.create({ data: req.body });
    res.status(201).json(task);
  } catch (error) { res.status(500).json({ error: 'Failed' }); }
};

exports.updateTask = async (req, res) => {
  try {
    const task = await prisma.task.update({
      where: { id: parseInt(req.params.id) },
      data: req.body
    });
    res.json(task);
  } catch (error) { res.status(500).json({ error: 'Failed' }); }
};
