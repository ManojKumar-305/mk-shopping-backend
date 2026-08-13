import express from 'express';
import { DeliveryOption } from '../models/DeliveryOption.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const expand = req.query.expand;
  const deliveryOptions = await DeliveryOption.findAll();
  let response = deliveryOptions;

  if (expand === 'estimatedDeliveryTime') {
    const now = Date.now();

    response = deliveryOptions.map(option => {
      const estimatedDeliveryTimeMs =
        now + option.deliveryDays * 24 * 60 * 60 * 1000;

      return {
        ...option.toJSON(),
        estimatedDeliveryTimeMs
      };
    });
  }

  res.json(response);
});

export default router;
