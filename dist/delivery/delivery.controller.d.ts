import { DeliveryService } from './delivery.service';
import { SendBatchDto } from './dto/send-batch.dto';
export declare class DeliveryController {
    private readonly deliveryService;
    constructor(deliveryService: DeliveryService);
    sendBatch(sendBatchDto: SendBatchDto): Promise<{
        batchId: string;
        message: string;
        count: number;
        method: string;
        status: string;
        invitations: {
            id: string;
            qrToken: string;
            status: import(".prisma/client").$Enums.InvitationStatus;
        }[];
    }>;
    getBatchStatus(batchId: string): Promise<{
        batchId: string;
        status: string;
        totalInvitations: number;
        sentSuccessfully: number;
        failed: number;
        pending: number;
        createdAt: Date;
        completedAt: Date;
        method: string;
    }>;
}
