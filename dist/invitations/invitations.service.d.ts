import { PrismaService } from '../prisma/prisma.service';
import { GenerateInvitationsDto } from './dto/generate-invitations.dto';
import { SendInvitationsDto } from './dto/send-invitations.dto';
export declare class InvitationsService {
    private prisma;
    constructor(prisma: PrismaService);
    generate(eventId: string, generateDto: GenerateInvitationsDto): Promise<{
        findOne(id: string): Promise<any>;
        findByQRToken(qrToken: string): Promise<any>;
        send(sendDto: SendInvitationsDto): Promise<{
            message: string;
            count: any;
            method: string;
            invitations: any;
        }>;
        getInvitationStats(eventId: string): Promise<{
            totalInvitations: any;
            sentInvitations: any;
            deliveredInvitations: any;
            pendingInvitations: any;
            failedInvitations: any;
        }>;
        generateQRToken(eventId: string, guestId: string): string;
    }>;
}
