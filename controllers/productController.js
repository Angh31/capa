const db = require('../db');

// --- CREATE ---
// Crear un nuevo producto (POST /api/products)
// --- CREATE ---
// Crear un nuevo producto (POST /api/products)
exports.createProduct = async (req, res) => {
    const { name, description, price, marca_id } = req.body; 
    try {
        const result = await db.query(
            'INSERT INTO products (name, description, price, marca_id) VALUES ($1, $2, $3, $4) RETURNING *',
            [name, description, price, marca_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al crear el producto' });
    }
};


// Obtener todos los productos con nombre de la marca ordenados por id del producto
exports.getProducts = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT p.id, p.name, p.description, p.price, m.name AS marca
      FROM products p
      LEFT JOIN marcas m ON p.marca_id = m.id
      ORDER BY p.id ASC
    `);
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener los productos' });
  }
};


// --- READ ---
// Obtener todos los productos (GET /api/products)

// --- COUNT ---
// Contar todos los productos (GET /api/products/conteo)
exports.conteoProducts = async (req, res) => {
  try {
    const result = await db.query('SELECT COUNT(*) FROM products');
    res.status(200).json({ count: parseInt(result.rows[0].count) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al contar los productos' });
  }
};

// --- SUM ---
// Sumar todos los precios de los productos (GET /api/products/total-cost)
exports.sumatoriaProducts = async (req, res) => {
  try {
    const result = await db.query('SELECT SUM(price) FROM products');
    res.status(200).json({ totalCost: parseFloat(result.rows[0].sum) || 0 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al calcular la sumatoria de precios' });
  }
};

// Obtener productos por marca (GET /api/pormarca/:id/products)
// Obtener productos por marca mostrando el nombre de la marca ordenados por id
exports.getProductsmarca = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query(
      `SELECT p.id, p.name, p.description, p.price, m.name AS marca
       FROM products p
       LEFT JOIN marcas m ON p.marca_id = m.id
       WHERE p.marca_id = $1
       ORDER BY p.id ASC`,
      [id]
    );
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener productos por marca' });
  }
};




