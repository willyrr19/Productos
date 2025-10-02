import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Navbar, Nav, Card, Form, Button, Table, Alert, Row, Col } from 'react-bootstrap';


// Hook personalizado para manejar API calls
const useApi = () => {
  const API_BASE = 'http://localhost:3000/api'; // Cambia esto según tu backend
  
  const fetchProducts = async () => {
    const response = await fetch(`${API_BASE}/productos`);
    if (!response.ok) throw new Error('Error al cargar productos');
    return await response.json();
  };
  
  const fetchProductById = async (id) => {
    const response = await fetch(`${API_BASE}/productos/${id}`);
    if (!response.ok) throw new Error('Producto no encontrado');
    return await response.json();
  };
  
  const createProduct = async (product) => {
    const response = await fetch(`${API_BASE}/productos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    });
    if (!response.ok) throw new Error('Error al crear producto');
    return await response.json();
  };
  
  const updateProduct = async (id, product) => {
    const response = await fetch(`${API_BASE}/productos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    });
    if (!response.ok) throw new Error('Error al actualizar producto');
    return await response.json();
  };
  
  const deleteProduct = async (id) => {
    const response = await fetch(`${API_BASE}/productos/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Error al eliminar producto');
    return await response.json();
  };
  
  return { fetchProducts, fetchProductById, createProduct, updateProduct, deleteProduct };
};

// Componente: Agregar Producto
const AgregarProducto = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    stock: ''
  });
  const [alert, setAlert] = useState({ show: false, variant: '', message: '' });
  const api = useApi();
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.createProduct(formData);
      setAlert({ show: true, variant: 'success', message: 'Producto agregado exitosamente' });
      setFormData({ nombre: '', descripcion: '', precio: '', stock: '' });
      setTimeout(() => setAlert({ show: false, variant: '', message: '' }), 3000);
    } catch (error) {
      setAlert({ show: true, variant: 'danger', message: error.message });
    }
  };
  
  return (
    <Card>
      <Card.Header className="bg-primary text-white">
        <h5 className="mb-0">Agregar Producto</h5>
      </Card.Header>
      <Card.Body>
        {alert.show && <Alert variant={alert.variant}>{alert.message}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Nombre del Producto</Form.Label>
            <Form.Control
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ingrese el nombre"
              required
            />
          </Form.Group>
          
          <Form.Group className="mb-3">
            <Form.Label>Descripción</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              placeholder="Ingrese la descripción"
            />
          </Form.Group>
          
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Precio</Form.Label>
                <Form.Control
                  type="number"
                  step="0.01"
                  name="precio"
                  value={formData.precio}
                  onChange={handleChange}
                  placeholder="0.00"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Stock</Form.Label>
                <Form.Control
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="0"
                  required
                />
              </Form.Group>
            </Col>
          </Row>
          
          <Button variant="primary" type="submit" className="w-100">
            Guardar Producto
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

// Componente: Modificar Producto
const ModificarProducto = () => {
  const [searchId, setSearchId] = useState('');
  const [formData, setFormData] = useState({
    id: '',
    nombre: '',
    descripcion: '',
    precio: '',
    stock: ''
  });
  const [alert, setAlert] = useState({ show: false, variant: '', message: '' });
  const [isLoaded, setIsLoaded] = useState(false);
  const api = useApi();
  
  const handleSearch = async () => {
    try {
      const product = await api.fetchProductById(searchId);
      setFormData(product);
      setIsLoaded(true);
      setAlert({ show: true, variant: 'info', message: 'Producto cargado correctamente' });
    } catch (error) {
      setAlert({ show: true, variant: 'danger', message: error.message });
      setIsLoaded(false);
    }
  };
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.updateProduct(formData.id, formData);
      setAlert({ show: true, variant: 'success', message: 'Producto actualizado exitosamente' });
      setTimeout(() => {
        setAlert({ show: false, variant: '', message: '' });
        setIsLoaded(false);
        setSearchId('');
        setFormData({ id: '', nombre: '', descripcion: '', precio: '', stock: '' });
      }, 3000);
    } catch (error) {
      setAlert({ show: true, variant: 'danger', message: error.message });
    }
  };
  
  return (
    <Card>
      <Card.Header className="bg-warning text-dark">
        <h5 className="mb-0">Modificar Producto</h5>
      </Card.Header>
      <Card.Body>
        {alert.show && <Alert variant={alert.variant}>{alert.message}</Alert>}
        
        <Row className="mb-4">
          <Col md={9}>
            <Form.Control
              type="text"
              placeholder="Ingrese el ID del producto"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
            />
          </Col>
          <Col md={3}>
            <Button variant="primary" onClick={handleSearch} className="w-100">
              Buscar
            </Button>
          </Col>
        </Row>
        
        {isLoaded && (
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>ID</Form.Label>
              <Form.Control type="text" value={formData.id} disabled />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Nombre del Producto</Form.Label>
              <Form.Control
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Descripción</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
              />
            </Form.Group>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Precio</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.01"
                    name="precio"
                    value={formData.precio}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Stock</Form.Label>
                  <Form.Control
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Button variant="warning" type="submit" className="w-100">
              Guardar Cambios
            </Button>
          </Form>
        )}
      </Card.Body>
    </Card>
  );
};

// Componente: Eliminar Producto
const EliminarProducto = () => {
  const [productId, setProductId] = useState('');
  const [alert, setAlert] = useState({ show: false, variant: '', message: '' });
  const api = useApi();
  
  const handleDelete = async () => {
    if (!productId) {
      setAlert({ show: true, variant: 'warning', message: 'Ingrese un ID válido' });
      return;
    }
    
    if (window.confirm(`¿Está seguro de eliminar el producto con ID: ${productId}?`)) {
      try {
        await api.deleteProduct(productId);
        setAlert({ show: true, variant: 'success', message: 'Producto eliminado exitosamente' });
        setProductId('');
        setTimeout(() => setAlert({ show: false, variant: '', message: '' }), 3000);
      } catch (error) {
        setAlert({ show: true, variant: 'danger', message: error.message });
      }
    }
  };
  
  return (
    <Card>
      <Card.Header className="bg-danger text-white">
        <h5 className="mb-0">Eliminar Producto</h5>
      </Card.Header>
      <Card.Body>
        {alert.show && <Alert variant={alert.variant}>{alert.message}</Alert>}
        
        <Form.Group className="mb-4">
          <Form.Label>ID del Producto</Form.Label>
          <Form.Control
            type="text"
            placeholder="Ingrese el ID del producto a eliminar"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
          />
        </Form.Group>
        
        <Button variant="danger" onClick={handleDelete} className="w-100">
          Eliminar Producto
        </Button>
      </Card.Body>
    </Card>
  );
};

// Componente: Listar Productos
const ListarProductos = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ show: false, variant: '', message: '' });
  const api = useApi();
  
  useEffect(() => {
    loadProducts();
  }, []);
  
  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await api.fetchProducts();
      setProducts(data);
    } catch (error) {
      setAlert({ show: true, variant: 'danger', message: error.message });
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Card>
      <Card.Header className="bg-success text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Lista de Productos</h5>
        <Button variant="light" size="sm" onClick={loadProducts}>
          Actualizar
        </Button>
      </Card.Header>
      <Card.Body>
        {alert.show && <Alert variant={alert.variant}>{alert.message}</Alert>}
        
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
          </div>
        ) : (
          <Table striped bordered hover responsive>
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Precio</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center">No hay productos registrados</td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.id}</td>
                    <td>{product.nombre}</td>
                    <td>{product.descripcion}</td>
                    <td>${parseFloat(product.precio).toFixed(2)}</td>
                    <td>{product.stock}</td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        )}
      </Card.Body>
    </Card>
  );
};

// Componente Principal: Dashboard
export default function Dashboard() {
  const [activeView, setActiveView] = useState('agregar');
  
  const renderView = () => {
    switch(activeView) {
      case 'agregar': return <AgregarProducto />;
      case 'modificar': return <ModificarProducto />;
      case 'eliminar': return <EliminarProducto />;
      case 'listar': return <ListarProductos />;
      default: return <AgregarProducto />;
    }
  };
  
  return (
    <div className="min-vh-100 bg-light">
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>Dashboard de Productos</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto">
              <Nav.Link 
                active={activeView === 'agregar'}
                onClick={() => setActiveView('agregar')}
              >
                Agregar
              </Nav.Link>
              <Nav.Link 
                active={activeView === 'modificar'}
                onClick={() => setActiveView('modificar')}
              >
                Modificar
              </Nav.Link>
              <Nav.Link 
                active={activeView === 'eliminar'}
                onClick={() => setActiveView('eliminar')}
              >
                Eliminar
              </Nav.Link>
              <Nav.Link 
                active={activeView === 'listar'}
                onClick={() => setActiveView('listar')}
              >
                Listar
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      
      <Container className="py-5">
        {renderView()}
      </Container>
    </div>
  );
}