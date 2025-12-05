import { InvitationsService } from './invitations.service';
import { GenerateInvitationsDto } from './dto/generate-invitations.dto';
import { SendInvitationsDto } from './dto/send-invitations.dto';
export declare class InvitationsController {
    private readonly invitationsService;
    constructor(invitationsService: InvitationsService);
    generate(eventId: string, generateDto: GenerateInvitationsDto): Promise<{
        message: string;
        count: number;
        invitations: ({
            guest: {
                email: string | null;
                id: string;
                fullName: string;
                createdAt: Date;
                updatedAt: Date;
                eventId: string;
                phone: string | null;
                guestCount: number;
                rsvpStatus: import(".prisma/client").$Enums.RsvpStatus;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            qrToken: string;
            eventId: string;
            guestId: string;
            status: import(".prisma/client").$Enums.InvitationStatus;
            sentAt: Date | null;
            deliveredAt: Date | null;
        })[];
    }>;
    findAll(eventId: string): Promise<({
        guest: {
            email: string | null;
            id: string;
            fullName: string;
            createdAt: Date;
            updatedAt: Date;
            eventId: string;
            phone: string | null;
            guestCount: number;
            rsvpStatus: import(".prisma/client").$Enums.RsvpStatus;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        qrToken: string;
        eventId: string;
        guestId: string;
        status: import(".prisma/client").$Enums.InvitationStatus;
        sentAt: Date | null;
        deliveredAt: Date | null;
    })[]>;
    getStats(eventId: string): Promise<{
        totalInvitations: number;
        sentInvitations: number;
        deliveredInvitations: number;
        pendingInvitations: number;
        failedInvitations: number;
    }>;
    findOne(id: string): Promise<{
        event: {
            id: string;
            name: string;
            date: Date;
            location: string | null;
        };
        guest: {
            email: string | null;
            id: string;
            fullName: string;
            createdAt: Date;
            updatedAt: Date;
            eventId: string;
            phone: string | null;
            guestCount: number;
            rsvpStatus: import(".prisma/client").$Enums.RsvpStatus;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        qrToken: string;
        eventId: string;
        guestId: string;
        status: import(".prisma/client").$Enums.InvitationStatus;
        sentAt: Date | null;
        deliveredAt: Date | null;
    }>;
    findByQRToken(qrToken: string): Promise<{
        event: {
            description: string | null;
            id: string;
            name: string;
            date: Date;
            location: string | null;
        };
        guest: {
            email: string | null;
            id: string;
            fullName: string;
            createdAt: Date;
            updatedAt: Date;
            eventId: string;
            phone: string | null;
            guestCount: number;
            rsvpStatus: import(".prisma/client").$Enums.RsvpStatus;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        qrToken: string;
        eventId: string;
        guestId: string;
        status: import(".prisma/client").$Enums.InvitationStatus;
        sentAt: Date | null;
        deliveredAt: Date | null;
    }>;
    send(sendDto: SendInvitationsDto): Promise<{
        message: string;
        count: number;
        method: string;
        invitations: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            qrToken: string;
            eventId: string;
            guestId: string;
            status: import(".prisma/client").$Enums.InvitationStatus;
            sentAt: Date | null;
            deliveredAt: Date | null;
        }[];
    }>;
}
