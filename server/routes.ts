import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWishlistItemSchema } from "@shared/schema";
import { ZodError } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all wishlist items
  app.get("/api/wishlist-items", async (_req, res) => {
    try {
      const items = await storage.getAllWishlistItems();
      res.json(items);
    } catch (error) {
      console.error(error);
      res.status(500).json({ Error: "Failed to fetch wishlist items" });
    }
  });

  // Get a single wishlist item
  app.get("/api/wishlist-items/:id", async (req, res) => {
    try {
      const item = await storage.getWishlistItem(req.params.id);
      if (!item) {
        return res.status(404).json({ Error: "Item not found" });
      }
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch wishlist item" });
    }
  });

  // Create a new wishlist item
  app.post("/api/wishlist-items", async (req, res) => {
    try {
      const validatedData = insertWishlistItemSchema.parse(req.body);
      const newItem = await storage.createWishlistItem(validatedData);
      res.status(201).json(newItem);
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ error: "Invalid request data", details: error });
      }
      res.status(500).json({ error: "Failed to create wishlist item" });
    }
  });

  // Update a wishlist item
  app.patch("/api/wishlist-items/:id", async (req, res) => {
    try {
      const validatedData = insertWishlistItemSchema.partial().parse(req.body);
      const updatedItem = await storage.updateWishlistItem(req.params.id, validatedData);
      
      if (!updatedItem) {
        return res.status(404).json({ error: "Item not found" });
      }
      
      res.json(updatedItem);
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ error: "Invalid request data", details: error });
      }
      res.status(500).json({ error: "Failed to update wishlist item" });
    }
  });

  // Delete a wishlist item
  app.delete("/api/wishlist-items/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteWishlistItem(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Item not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete wishlist item" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
