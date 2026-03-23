const prisma = require('../prisma/client');

exports.getCompanies = async (req, res) => {
  const { search } = req.query;
  try {
    const companies = await prisma.company.findMany({
      where: search ? {
        name: { contains: search, mode: 'insensitive' }
      } : {},
      include: {
        contacts: true,
      },
      orderBy: { updatedAt: 'desc' }
    });
    res.json(companies);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch companies' });
  }
};

exports.getCompanyById = async (req, res) => {
  try {
    const company = await prisma.company.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        contacts: true,
        interactions: {
          include: { contact: true },
          orderBy: { date: 'desc' }
        }
      }
    });
    if (!company) return res.status(404).json({ error: 'Not found' });
    res.json(company);
  } catch (error) {
    res.status(500).json({ error: 'Failed' });
  }
};

exports.createCompany = async (req, res) => {
  try {
    const company = await prisma.company.create({
      data: req.body,
    });
    res.status(201).json(company);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create company' });
  }
};

exports.updateCompany = async (req, res) => {
  try {
    const company = await prisma.company.update({
      where: { id: parseInt(req.params.id) },
      data: req.body
    });
    res.json(company);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update company' });
  }
};

exports.deleteCompany = async (req, res) => {
  try {
    await prisma.company.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete company' });
  }
};
