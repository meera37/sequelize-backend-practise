import Report from '../models/Report.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import sequelize from '../config/db.js';
// List all reports
export const listReports = async (req, res) => {
  try {
    const reports = await Report.findAll();
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single report by ID
export const getReport = async (req, res) => {
  try {
    const report = await Report.findByPk(req.params.id);
    if (!report) return res.status(404).json({ message: "Report not found" });
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create
export const createReport = async (req, res) => {
  try {
    const payload = {
      ...req.body,
      userId: req.user ? req.user.id : req.body.userId,
    };

    const r = await Report.create(payload);
    res.status(201).json(r);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update
export const updateReport = async (req, res) => {
  try {
    await Report.update(req.body, { where: { id: req.params.id } });
    res.json({ message: 'Updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete
export const deleteReport = async (req, res) => {
  try {
    await Report.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Dashboard aggregates
export const dashboardSummary = async (req, res) => {
  try {
    const totals = await Product.findAll({
      attributes: [
        [sequelize.fn('COUNT', sequelize.col('id')), 'totalProducts'],
        [sequelize.fn('SUM', sequelize.col('stock')), 'totalStock'],
        [sequelize.fn('AVG', sequelize.col('price')), 'avgPrice'],
      ],
      raw: true,
    });

    const reportsPerUser = await Report.findAll({
      attributes: [
        'userId',
        [sequelize.fn('COUNT', sequelize.col('id')), 'reportCount'],
      ],
      group: ['userId'],
      include: [{ model: User, attributes: ['name'] }],
    });

    res.json({ totals: totals[0], reportsPerUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
