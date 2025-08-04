
import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import {
  createCategoryInputSchema,
  updateCategoryInputSchema,
  createProductInputSchema,
  updateProductInputSchema,
  createIngredientInputSchema,
  createClientInputSchema,
  createProductionLotInputSchema,
  createSaleInputSchema,
  createSaleItemInputSchema,
  createStockMovementInputSchema,
  createProductRecipeInputSchema,
  posCartSchema
} from './schema';

// Import handlers
import { createCategory } from './handlers/create_category';
import { getCategories } from './handlers/get_categories';
import { updateCategory } from './handlers/update_category';
import { deleteCategory } from './handlers/delete_category';
import { createProduct } from './handlers/create_product';
import { getProducts } from './handlers/get_products';
import { getProduct } from './handlers/get_product';
import { updateProduct } from './handlers/update_product';
import { deleteProduct } from './handlers/delete_product';
import { createIngredient } from './handlers/create_ingredient';
import { getIngredients } from './handlers/get_ingredients';
import { createClient } from './handlers/create_client';
import { getClients } from './handlers/get_clients';
import { createProductionLot } from './handlers/create_production_lot';
import { getProductionLots } from './handlers/get_production_lots';
import { createSale } from './handlers/create_sale';
import { getSales } from './handlers/get_sales';
import { getSale } from './handlers/get_sale';
import { createSaleItem } from './handlers/create_sale_item';
import { getStockMovements } from './handlers/get_stock_movements';
import { createStockMovement } from './handlers/create_stock_movement';
import { createProductRecipe } from './handlers/create_product_recipe';
import { getProductRecipes } from './handlers/get_product_recipes';
import { processPOSSale } from './handlers/process_pos_sale';
import { getLowStockProducts } from './handlers/get_low_stock_products';
import { getLowStockIngredients } from './handlers/get_low_stock_ingredients';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Category routes
  createCategory: publicProcedure
    .input(createCategoryInputSchema)
    .mutation(({ input }) => createCategory(input)),
  getCategories: publicProcedure
    .query(() => getCategories()),
  updateCategory: publicProcedure
    .input(updateCategoryInputSchema)
    .mutation(({ input }) => updateCategory(input)),
  deleteCategory: publicProcedure
    .input(z.number())
    .mutation(({ input }) => deleteCategory(input)),

  // Product routes
  createProduct: publicProcedure
    .input(createProductInputSchema)
    .mutation(({ input }) => createProduct(input)),
  getProducts: publicProcedure
    .query(() => getProducts()),
  getProduct: publicProcedure
    .input(z.number())
    .query(({ input }) => getProduct(input)),
  updateProduct: publicProcedure
    .input(updateProductInputSchema)
    .mutation(({ input }) => updateProduct(input)),
  deleteProduct: publicProcedure
    .input(z.number())
    .mutation(({ input }) => deleteProduct(input)),
  getLowStockProducts: publicProcedure
    .query(() => getLowStockProducts()),

  // Ingredient routes
  createIngredient: publicProcedure
    .input(createIngredientInputSchema)
    .mutation(({ input }) => createIngredient(input)),
  getIngredients: publicProcedure
    .query(() => getIngredients()),
  getLowStockIngredients: publicProcedure
    .query(() => getLowStockIngredients()),

  // Client routes
  createClient: publicProcedure
    .input(createClientInputSchema)
    .mutation(({ input }) => createClient(input)),
  getClients: publicProcedure
    .query(() => getClients()),

  // Production lot routes
  createProductionLot: publicProcedure
    .input(createProductionLotInputSchema)
    .mutation(({ input }) => createProductionLot(input)),
  getProductionLots: publicProcedure
    .query(() => getProductionLots()),

  // Sale routes
  createSale: publicProcedure
    .input(createSaleInputSchema)
    .mutation(({ input }) => createSale(input)),
  getSales: publicProcedure
    .query(() => getSales()),
  getSale: publicProcedure
    .input(z.number())
    .query(({ input }) => getSale(input)),
  createSaleItem: publicProcedure
    .input(createSaleItemInputSchema)
    .mutation(({ input }) => createSaleItem(input)),

  // Stock movement routes
  getStockMovements: publicProcedure
    .query(() => getStockMovements()),
  createStockMovement: publicProcedure
    .input(createStockMovementInputSchema)
    .mutation(({ input }) => createStockMovement(input)),

  // Product recipe routes
  createProductRecipe: publicProcedure
    .input(createProductRecipeInputSchema)
    .mutation(({ input }) => createProductRecipe(input)),
  getProductRecipes: publicProcedure
    .input(z.number().optional())
    .query(({ input }) => getProductRecipes(input)),

  // POS routes
  processPOSSale: publicProcedure
    .input(z.object({
      cart: posCartSchema,
      saleData: z.object({
        client_id: z.number().nullable(),
        payment_method: z.enum(['cash', 'card', 'bank_transfer', 'other']),
        status: z.enum(['pending', 'completed', 'cancelled', 'refunded']).default('completed'),
        notes: z.string().nullable()
      })
    }))
    .mutation(({ input }) => processPOSSale(input.cart, input.saleData)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();
