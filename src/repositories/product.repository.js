import { ProductModel } from '../models/product.model.js';

class ProductRepository {
  async getAll(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    return ProductModel.find({ deleted: { $ne: true } })
      .skip(skip)
      .limit(limit);
  }

  async getById(id) {
    return ProductModel.findById(id);
  }

  async create(data) {
    return ProductModel.create(data);
  }

  async updateById(id, data) {
    return ProductModel.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteById(id) {
    return ProductModel.findByIdAndDelete(id);
  }
}

export default new ProductRepository();