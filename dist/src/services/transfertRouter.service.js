"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.routeTransfer = void 0;
const nita_service_1 = require("./nita.service");
const amana_service_1 = require("./amana.service");
const transfer_model_1 = require("../models/transfer.model");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const routeTransfer = async (payload) => {
    const { operator, sender, receiver, amount } = payload;
    // Récupérer le pourcentage de commission depuis .env
    const commissionRate = parseFloat(process.env.BRIDGE_COMMISSION || '0.025'); // 2.5% par défaut
    const bridgeCommission = parseFloat((amount * commissionRate).toFixed(2));
    const netAmount = parseFloat((amount - bridgeCommission).toFixed(2));
    let result;
    switch (operator.toUpperCase()) {
        case 'NITA':
            result = await (0, nita_service_1.processNitaTransfer)({ ...payload, amount: netAmount });
            break;
        case 'AMANA':
            result = await (0, amana_service_1.processAmanaTransfer)({ ...payload, amount: netAmount });
            break;
        default:
            throw new Error(`Opérateur non supporté : ${operator}`);
    }
    // Enregistrement dans MongoDB
    await transfer_model_1.Transfer.create({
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
exports.routeTransfer = routeTransfer;
