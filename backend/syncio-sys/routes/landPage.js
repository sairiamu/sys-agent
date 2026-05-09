
import { Router } from "express";
const router = Router();


router.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Syncio land page!' });
});

export default router;