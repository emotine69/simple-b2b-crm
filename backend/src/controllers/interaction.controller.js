const prisma = require('../prisma/client');

exports.getInteractions = async (req, res) => {
  const { contactId, companyId } = req.query;
  try {
    let where = {};
    if (contactId) where.contactId = parseInt(contactId);
    if (companyId) where.companyId = parseInt(companyId);
    
    const interactions = await prisma.interaction.findMany({
      where,
      orderBy: { date: 'desc' }
    });
    res.json(interactions);
  } catch (error) { res.status(500).json({ error: 'Failed' }); }
};

exports.createInteraction = async (req, res) => {
  try {
    const interaction = await prisma.interaction.create({ data: req.body });
    res.status(201).json(interaction);
  } catch (error) { res.status(500).json({ error: 'Failed' }); }
};
