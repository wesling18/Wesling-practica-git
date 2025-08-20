import express from "express";
import { calcularCompra } from
    "../controllers/compra.controller.js";
const router = express.Router();
router.post("/compra", calcularCompra);
export default router;