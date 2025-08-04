
import { serial, text, pgTable, timestamp, numeric, integer, boolean, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const paymentMethodEnum = pgEnum('payment_method', ['cash', 'card', 'bank_transfer', 'other']);
export const saleStatusEnum = pgEnum('sale_status', ['pending', 'completed', 'cancelled', 'refunded']);
export const movementTypeEnum = pgEnum('movement_type', ['in', 'out', 'adjustment']);
export const referenceTypeEnum = pgEnum('reference_type', ['sale', 'production', 'purchase', 'adjustment', 'other']);

// Categories table
export const categoriesTable = pgTable('categories', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Products table
export const productsTable = pgTable('products', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  sku: text('sku').notNull().unique(),
  category_id: integer('category_id').references(() => categoriesTable.id),
  price: numeric('price', { precision: 10, scale: 2 }).notNull(),
  cost: numeric('cost', { precision: 10, scale: 2 }).notNull(),
  stock_quantity: integer('stock_quantity').notNull().default(0),
  min_stock_level: integer('min_stock_level').notNull().default(0),
  is_active: boolean('is_active').notNull().default(true),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Ingredients table
export const ingredientsTable = pgTable('ingredients', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  unit: text('unit').notNull(), // kg, liter, piece, etc.
  cost_per_unit: numeric('cost_per_unit', { precision: 10, scale: 4 }).notNull(),
  stock_quantity: numeric('stock_quantity', { precision: 10, scale: 4 }).notNull().default('0'),
  min_stock_level: numeric('min_stock_level', { precision: 10, scale: 4 }).notNull().default('0'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Clients table
export const clientsTable = pgTable('clients', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email'),
  phone: text('phone'),
  address: text('address'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Production lots table
export const productionLotsTable = pgTable('production_lots', {
  id: serial('id').primaryKey(),
  product_id: integer('product_id').notNull().references(() => productsTable.id),
  quantity_produced: integer('quantity_produced').notNull(),
  production_date: timestamp('production_date').notNull(),
  cost_per_unit: numeric('cost_per_unit', { precision: 10, scale: 2 }).notNull(),
  notes: text('notes'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Sales table
export const salesTable = pgTable('sales', {
  id: serial('id').primaryKey(),
  client_id: integer('client_id').references(() => clientsTable.id),
  total_amount: numeric('total_amount', { precision: 10, scale: 2 }).notNull(),
  tax_amount: numeric('tax_amount', { precision: 10, scale: 2 }).notNull().default('0'),
  discount_amount: numeric('discount_amount', { precision: 10, scale: 2 }).notNull().default('0'),
  payment_method: paymentMethodEnum('payment_method').notNull(),
  status: saleStatusEnum('status').notNull().default('pending'),
  notes: text('notes'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Sale items table
export const saleItemsTable = pgTable('sale_items', {
  id: serial('id').primaryKey(),
  sale_id: integer('sale_id').notNull().references(() => salesTable.id, { onDelete: 'cascade' }),
  product_id: integer('product_id').notNull().references(() => productsTable.id),
  quantity: integer('quantity').notNull(),
  unit_price: numeric('unit_price', { precision: 10, scale: 2 }).notNull(),
  total_price: numeric('total_price', { precision: 10, scale: 2 }).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Stock movements table
export const stockMovementsTable = pgTable('stock_movements', {
  id: serial('id').primaryKey(),
  product_id: integer('product_id').references(() => productsTable.id),
  ingredient_id: integer('ingredient_id').references(() => ingredientsTable.id),
  movement_type: movementTypeEnum('movement_type').notNull(),
  quantity: numeric('quantity', { precision: 10, scale: 4 }).notNull(),
  reference_type: referenceTypeEnum('reference_type'),
  reference_id: integer('reference_id'),
  notes: text('notes'),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Product recipes table (ingredients needed for each product)
export const productRecipesTable = pgTable('product_recipes', {
  id: serial('id').primaryKey(),
  product_id: integer('product_id').notNull().references(() => productsTable.id, { onDelete: 'cascade' }),
  ingredient_id: integer('ingredient_id').notNull().references(() => ingredientsTable.id),
  quantity_needed: numeric('quantity_needed', { precision: 10, scale: 4 }).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Relations
export const categoriesRelations = relations(categoriesTable, ({ many }) => ({
  products: many(productsTable),
}));

export const productsRelations = relations(productsTable, ({ one, many }) => ({
  category: one(categoriesTable, {
    fields: [productsTable.category_id],
    references: [categoriesTable.id],
  }),
  saleItems: many(saleItemsTable),
  productionLots: many(productionLotsTable),
  recipes: many(productRecipesTable),
  stockMovements: many(stockMovementsTable),
}));

export const clientsRelations = relations(clientsTable, ({ many }) => ({
  sales: many(salesTable),
}));

export const salesRelations = relations(salesTable, ({ one, many }) => ({
  client: one(clientsTable, {
    fields: [salesTable.client_id],
    references: [clientsTable.id],
  }),
  items: many(saleItemsTable),
}));

export const saleItemsRelations = relations(saleItemsTable, ({ one }) => ({
  sale: one(salesTable, {
    fields: [saleItemsTable.sale_id],
    references: [salesTable.id],
  }),
  product: one(productsTable, {
    fields: [saleItemsTable.product_id],
    references: [productsTable.id],
  }),
}));

export const productionLotsRelations = relations(productionLotsTable, ({ one }) => ({
  product: one(productsTable, {
    fields: [productionLotsTable.product_id],
    references: [productsTable.id],
  }),
}));

export const ingredientsRelations = relations(ingredientsTable, ({ many }) => ({
  recipes: many(productRecipesTable),
  stockMovements: many(stockMovementsTable),
}));

export const productRecipesRelations = relations(productRecipesTable, ({ one }) => ({
  product: one(productsTable, {
    fields: [productRecipesTable.product_id],
    references: [productsTable.id],
  }),
  ingredient: one(ingredientsTable, {
    fields: [productRecipesTable.ingredient_id],
    references: [ingredientsTable.id],
  }),
}));

export const stockMovementsRelations = relations(stockMovementsTable, ({ one }) => ({
  product: one(productsTable, {
    fields: [stockMovementsTable.product_id],
    references: [productsTable.id],
  }),
  ingredient: one(ingredientsTable, {
    fields: [stockMovementsTable.ingredient_id],
    references: [ingredientsTable.id],
  }),
}));

// Export all tables for relation queries
export const tables = {
  categories: categoriesTable,
  products: productsTable,
  ingredients: ingredientsTable,
  clients: clientsTable,
  productionLots: productionLotsTable,
  sales: salesTable,
  saleItems: saleItemsTable,
  stockMovements: stockMovementsTable,
  productRecipes: productRecipesTable,
};
