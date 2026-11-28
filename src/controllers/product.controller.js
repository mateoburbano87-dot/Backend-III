import productService from '../services/product.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

class ProductController {
  getAll = asyncHandler(async (req, res) => {
    // Reutilizamos el patrón de users y orders
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;

    const products = await productService.getAllProducts(page, limit);
    res.status(200).json(products);
  });

  getById = asyncHandler(async (req, res) => {
    const product = await productService.getProductById(req.params.id);
    res.status(200).json(product);
  });

  create = asyncHandler(async (req, res) => {
    const product = await productService.createProduct(req.body);
    res.status(201).json(product);
  });

  update = asyncHandler(async (req, res) => {
    const product = await productService.updateProduct(req.params.id, req.body);
    res.status(200).json(product);
  });

  delete = asyncHandler(async (req, res) => {
    await productService.deleteProduct(req.params.id);
    res.status(204).send();
  });
}

export default new ProductController();