const prisma = require('../prisma/client');

exports.getContacts = async (req, res) => {
  const { companyId } = req.query;
  try {
    const contacts = await prisma.contact.findMany({
      where: companyId ? { companyId: parseInt(companyId) } : {},
      include: { company: true },
      orderBy: { name: 'asc' }
    });
    res.json(contacts);
  } catch (error) { res.status(500).json({ error: 'Failed' }); }
};

exports.getContactById = async (req, res) => {
  try {
    const contact = await prisma.contact.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        interactions: { orderBy: { date: 'desc' } },
        tasks: { orderBy: { dueDate: 'asc' } }
      }
    });
    if (!contact) return res.status(404).json({ error: 'Not found' });
    res.json(contact);
  } catch (error) { res.status(500).json({ error: 'Failed' }); }
};

exports.createContact = async (req, res) => {
  try {
    const contact = await prisma.contact.create({ data: req.body });
    res.status(201).json(contact);
  } catch (error) { res.status(500).json({ error: 'Failed' }); }
};

exports.deleteContact = async (req, res) => {
  try {
    await prisma.contact.delete({ where: { id: parseInt(req.params.id) } });
    res.status(204).send();
  } catch (error) { res.status(500).json({ error: 'Failed to delete' }); }
};
