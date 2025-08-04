
import { z } from 'zod';

// Category schema
export const categorySchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Category = z.infer<typeof categorySchema>;

export const createCategoryInputSchema = z.object({
  name: z.string().min(1, "Category name is required"),
  description: z.string().nullable()
});

export type CreateCategoryInput = z.infer<typeof createCategoryInputSchema>;

export const updateCategoryInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1).optional(),
  description: z.string().nullable().optional()
});

export type UpdateCategoryInput = z.infer<typeof updateCategoryInputSchema>;

// Product schema
export const productSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  sku: z.string(),
  category_id: z.number().nullable(),
  price: z.number(),
  cost: z.number(),
  stock_quantity: z.number().int(),
  min_stock_level: z.number().int(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Product = z.infer<typeof productSchema>;

export const createProductInputSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().nullable(),
  sku: z.string().min(1, "SKU is required"),
  category_id: z.number().nullable(),
  price: z.number().positive("Price must be positive"),
  cost: z.number().nonnegative("Cost must be non-negative"),
  stock_quantity: z.number().int().nonnegative("Stock quantity must be non-negative"),
  min_stock_level: z.number().int().nonnegative("Minimum stock level must be non-negative"),
  is_active: z.boolean().default(true)
});

export type CreateProductInput = z.infer<typeof createProductInputSchema>;

export const updateProductInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1).optional(),
  description: z.string().nullable().optional(),
  sku: z.string().min(1).optional(),
  category_id: z.number().nullable().optional(),
  price: z.number().positive().optional(),
  cost: z.number().nonnegative().optional(),
  stock_quantity: z.number().int().nonnegative().optional(),
  min_stock_level: z.number().int().nonnegative().optional(),
  is_active: z.boolean().optional()
});

export type UpdateProductInput = z.infer<typeof updateProductInputSchema>;

// Ingredient schema
export const ingredientSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  unit: z.string(),
  cost_per_unit: z.number(),
  stock_quantity: z.number(),
  min_stock_level: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Ingredient = z.infer<typeof ingredientSchema>;

export const createIngredientInputSchema = z.object({
  name: z.string().min(1, "Ingredient name is required"),
  description: z.string().nullable(),
  unit: z.string().min(1, "Unit is required"),
  cost_per_unit: z.number().nonnegative("Cost per unit must be non-negative"),
  stock_quantity: z.number().nonnegative("Stock quantity must be non-negative"),
  min_stock_level: z.number().nonnegative("Minimum stock level must be non-negative")
});

export type CreateIngredientInput = z.infer<typeof createIngredientInputSchema>;

// Client schema
export const clientSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
  address: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Client = z.infer<typeof clientSchema>;

export const createClientInputSchema = z.object({
  name: z.string().min(1, "Client name is required"),
  email: z.string().email().nullable(),
  phone: z.string().nullable(),
  address: z.string().nullable()
});

export type CreateClientInput = z.infer<typeof createClientInputSchema>;

// Production lot schema
export const productionLotSchema = z.object({
  id: z.number(),
  product_id: z.number(),
  quantity_produced: z.number().int(),
  production_date: z.coerce.date(),
  cost_per_unit: z.number(),
  notes: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type ProductionLot = z.infer<typeof productionLotSchema>;

export const createProductionLotInputSchema = z.object({
  product_id: z.number(),
  quantity_produced: z.number().int().positive("Quantity produced must be positive"),
  production_date: z.coerce.date(),
  cost_per_unit: z.number().nonnegative("Cost per unit must be non-negative"),
  notes: z.string().nullable()
});

export type CreateProductionLotInput = z.infer<typeof createProductionLotInputSchema>;

// Sale schema
export const saleSchema = z.object({
  id: z.number(),
  client_id: z.number().nullable(),
  total_amount: z.number(),
  tax_amount: z.number(),
  discount_amount: z.number(),
  payment_method: z.enum(['cash', 'card', 'bank_transfer', 'other']),
  status: z.enum(['pending', 'completed', 'cancelled', 'refunded']),
  notes: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Sale = z.infer<typeof saleSchema>;

export const createSaleInputSchema = z.object({
  client_id: z.number().nullable(),
  total_amount: z.number().positive("Total amount must be positive"),
  tax_amount: z.number().nonnegative("Tax amount must be non-negative"),
  discount_amount: z.number().nonnegative("Discount amount must be non-negative"),
  payment_method: z.enum(['cash', 'card', 'bank_transfer', 'other']),
  status: z.enum(['pending', 'completed', 'cancelled', 'refunded']).default('pending'),
  notes: z.string().nullable()
});

export type CreateSaleInput = z.infer<typeof createSaleInputSchema>;

// Sale item schema
export const saleItemSchema = z.object({
  id: z.number(),
  sale_id: z.number(),
  product_id: z.number(),
  quantity: z.number().int(),
  unit_price: z.number(),
  total_price: z.number(),
  created_at: z.coerce.date()
});

export type SaleItem = z.infer<typeof saleItemSchema>;

export const createSaleItemInputSchema = z.object({
  sale_id: z.number(),
  product_id: z.number(),
  quantity: z.number().int().positive("Quantity must be positive"),
  unit_price: z.number().nonnegative("Unit price must be non-negative")
});

export type CreateSaleItemInput = z.infer<typeof createSaleItemInputSchema>;

// Stock movement schema
export const stockMovementSchema = z.object({
  id: z.number(),
  product_id: z.number().nullable(),
  ingredient_id: z.number().nullable(),
  movement_type: z.enum(['in', 'out', 'adjustment']),
  quantity: z.number(),
  reference_type: z.enum(['sale', 'production', 'purchase', 'adjustment', 'other']).nullable(),
  reference_id: z.number().nullable(),
  notes: z.string().nullable(),
  created_at: z.coerce.date()
});

export type StockMovement = z.infer<typeof stockMovementSchema>;

export const createStockMovementInputSchema = z.object({
  product_id: z.number().nullable(),
  ingredient_id: z.number().nullable(),
  movement_type: z.enum(['in', 'out', 'adjustment']),
  quantity: z.number(),
  reference_type: z.enum(['sale', 'production', 'purchase', 'adjustment', 'other']).nullable(),
  reference_id: z.number().nullable(),
  notes: z.string().nullable()
});

export type CreateStockMovementInput = z.infer<typeof createStockMovementInputSchema>;

// Product recipe schema
export const productRecipeSchema = z.object({
  id: z.number(),
  product_id: z.number(),
  ingredient_id: z.number(),
  quantity_needed: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type ProductRecipe = z.infer<typeof productRecipeSchema>;

export const createProductRecipeInputSchema = z.object({
  product_id: z.number(),
  ingredient_id: z.number(),
  quantity_needed: z.number().positive("Quantity needed must be positive")
});

export type CreateProductRecipeInput = z.infer<typeof createProductRecipeInputSchema>;

// POS Cart Item schema (for client-side state management)
export const posCartItemSchema = z.object({
  product_id: z.number(),
  name: z.string(),
  price: z.number(),
  quantity: z.number().int().positive(),
  total: z.number()
});

export type PosCartItem = z.infer<typeof posCartItemSchema>;

export const posCartSchema = z.object({
  items: z.array(posCartItemSchema),
  subtotal: z.number(),
  tax_amount: z.number(),
  discount_amount: z.number(),
  total: z.number()
});

export type PosCart = z.infer<typeof posCartSchema>;
