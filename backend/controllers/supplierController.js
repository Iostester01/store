const Supplier = require('../models/Supplier');
const Product = require('../models/Product');

exports.getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find().sort({ name: 1 });
    res.json({ suppliers });
  } catch (error) {
    console.error('Get suppliers error:', error);
    res.status(500).json({ message: 'Failed to fetch suppliers' });
  }
};

exports.createSupplier = async (req, res) => {
  const { name, contact, email, address } = req.body;

  try {
    const supplier = await Supplier.create({ name, contact, email, address });
    res.status(201).json({ supplier, message: 'Supplier created successfully' });
  } catch (error) {
    console.error('Create supplier error:', error);
    res.status(500).json({ message: 'Failed to create supplier' });
  }
};

exports.updateSupplier = async (req, res) => {
  const { name, contact, email, address } = req.body;

  try {
    const supplier = await Supplier.findByIdAndUpdate(
      req.params.id,
      { name, contact, email, address },
      { new: true, runValidators: true }
    );

    if (!supplier) {
      return res.status(404).json({ message: 'Supplier not found' });
    }

    res.json({ supplier, message: 'Supplier updated successfully' });
  } catch (error) {
    console.error('Update supplier error:', error);
    res.status(500).json({ message: 'Failed to update supplier' });
  }
};

exports.deleteSupplier = async (req, res) => {
  try {
    const inUse = await Product.exists({ supplier: req.params.id });
    if (inUse) {
      return res.status(400).json({
        message: 'Cannot delete supplier that is linked to existing products'
      });
    }

    const supplier = await Supplier.findByIdAndDelete(req.params.id);

    if (!supplier) {
      return res.status(404).json({ message: 'Supplier not found' });
    }

    res.json({ message: 'Supplier deleted successfully' });
  } catch (error) {
    console.error('Delete supplier error:', error);
    res.status(500).json({ message: 'Failed to delete supplier' });
  }
};


