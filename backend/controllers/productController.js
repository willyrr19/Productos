const db = require('../config/database');

exports.getAllProducts = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM productos ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({ 
      error: 'Error al obtener productos',
      message: error.message 
    });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM productos WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error('Error al obtener producto:', error);
    res.status(500).json({ 
      error: 'Error al obtener producto',
      message: error.message 
    });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock } = req.body;
    
    if (!nombre || !precio || stock === undefined) {
      return res.status(400).json({ 
        error: 'Faltan campos requeridos: nombre, precio y stock son obligatorios' 
      });
    }
    
    const [result] = await db.query(
      'INSERT INTO productos (nombre, descripcion, precio, stock) VALUES (?, ?, ?, ?)',
      [nombre, descripcion || null, precio, stock]
    );
    
    res.status(201).json({
      message: 'Producto creado exitosamente',
      id: result.insertId,
      producto: { id: result.insertId, nombre, descripcion, precio, stock }
    });
  } catch (error) {
    console.error('Error al crear producto:', error);
    res.status(500).json({ 
      error: 'Error al crear producto',
      message: error.message 
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock } = req.body;
    
    const [existing] = await db.query('SELECT * FROM productos WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    
    if (!nombre || !precio || stock === undefined) {
      return res.status(400).json({ 
        error: 'Faltan campos requeridos: nombre, precio y stock son obligatorios' 
      });
    }
    
    await db.query(
      'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, stock = ? WHERE id = ?',
      [nombre, descripcion || null, precio, stock, id]
    );
    
    res.json({
      message: 'Producto actualizado exitosamente',
      producto: { id, nombre, descripcion, precio, stock }
    });
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    res.status(500).json({ 
      error: 'Error al actualizar producto',
      message: error.message 
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    
    const [existing] = await db.query('SELECT * FROM productos WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    
    await db.query('DELETE FROM productos WHERE id = ?', [id]);
    
    res.json({
      message: 'Producto eliminado exitosamente',
      id: id
    });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    res.status(500).json({ 
      error: 'Error al eliminar producto',
      message: error.message 
    });
  }
};