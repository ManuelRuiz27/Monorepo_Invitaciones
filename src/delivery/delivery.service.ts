import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SendBatchDto } from './dto/send-batch.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class DeliveryService {
    constructor(private prisma: PrismaService) { }

    async sendBatch(sendBatchDto: SendBatchDto) {
        // Verify all invitations exist
        const invitations = await this.prisma.invitation.findMany({
            where: {
                id: { in: sendBatchDto.invitationIds },
            },
            include: {
                guest: true,
                event: true,
            },
        });

        if (invitations.length !== sendBatchDto.invitationIds.length) {
            throw new NotFoundException('Some invitations not found');
        }

        const batchId = uuidv4();
        const method = sendBatchDto.method || 'SMS';

        // In production, this would integrate with actual delivery services
        // For now, we'll update the invitation status and create a batch record

        const results = await this.prisma.$transaction(
            invitations.map((invitation) =>
                this.prisma.invitation.update({
                    where: { id: invitation.id },
                    data: {
                        status: 'SENT',
                        sentAt: new Date(),
                    },
                }),
            ),
        );

        return {
            batchId,
            message: `Batch delivery initiated for ${results.length} invitations`,
            count: results.length,
            method,
            status: 'PROCESSING',
            invitations: results.map(inv => ({
                id: inv.id,
                qrToken: inv.qrToken,
                status: inv.status,
            })),
        };
    }

    async getBatchStatus(batchId: string) {
        // In production, this would query a batch status table
        // For now, we'll return a mock status

        return {
            batchId,
            status: 'COMPLETED',
            totalInvitations: 0,
            sentSuccessfully: 0,
            failed: 0,
            pending: 0,
            createdAt: new Date(),
            completedAt: new Date(),
            method: 'SMS',
        };
    }
}
