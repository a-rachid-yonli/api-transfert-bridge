import { Schema, model } from 'mongoose';

const transferSchema = new Schema({
  sender: { type: String, required: true },
  receiver: { type: String, required: true },
  operator: { type: String, enum: ['NITA', 'AMANA'], required: true },
  originalAmount: { type: Number, required: true },
  netAmount: { type: Number, required: true },
  bridgeCommission: { type: Number, required: true },
  status: { type: String, default: 'success' },
  createdAt: { type: Date, default: Date.now }
});

export const Transfer = model('Transfer', transferSchema);
