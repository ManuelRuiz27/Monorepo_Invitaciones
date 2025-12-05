import { PrismaService } from '../prisma/prisma.service';
import { SendBatchDto } from './dto/send-batch.dto';
export declare class DeliveryService {
    private prisma;
    constructor(prisma: PrismaService);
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
