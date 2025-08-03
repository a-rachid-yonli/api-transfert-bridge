import { processNitaTransfer } from './nita.service';
import { processAmanaTransfer } from './amana.service';
import { Transfer } from '../models/transfer.model';
import dotenv from 'dotenv';
dotenv.config();

type TransferPayload = {
  sender: string;
  receiver: string;
  amount: number;
  operator: 'NITA' | 'AMANA';
};

export const routeTransfer = async (payload: TransferPayload) => {
  const { operator, sender, receiver, amount } = payload;

  // Récupérer le pourcentage de commission depuis .env
  const commissionRate = parseFloat(process.env.BRIDGE_COMMISSION || '0.025'); // 2.5% par défaut
  const bridgeCommission = parseFloat((amount * commissionRate).toFixed(2));
  const netAmount = parseFloat((amount - bridgeCommission).toFixed(2));

  let result;

  switch (operator.toUpperCase()) {
    case 'NITA':
      result = await processNitaTransfer({ ...payload, amount: netAmount });
      break;
    case 'AMANA':
      result = await processAmanaTransfer({ ...payload, amount: netAmount });
      break;
    default:
      throw new Error(`Opérateur non supporté : ${operator}`);
  }

  // Enregistrement dans MongoDB
  await Transfer.create({
    sender,
    receiver,
    operator,
    originalAmount: amount,
    netAmount,
    bridgeCommission,
    status: 'success'
  });

  return {
    transferOperatorResponse: result,
    bridgeCommission,
    netAmount,
  };
};
