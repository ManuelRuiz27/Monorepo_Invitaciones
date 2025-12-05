import { PrismaService } from '../prisma/prisma.service';
import { RsvpDto } from './dto/rsvp.dto';
export declare class GuestService {
    private prisma;
    constructor(prisma: PrismaService);
    getInvitation(token: string): Promise<{
        invitation: {
            id: string;
            qrToken: string;
            status: import(".prisma/client").$Enums.InvitationStatus;
        };
        guest: {
            id: string;
            fullName: string;
            guestCount: number;
            rsvpStatus: import(".prisma/client").$Enums.RsvpStatus;
        };
        event: {
            description: string | null;
            id: string;
            name: string;
            date: Date;
            location: string | null;
        };
    }>;
    confirmRsvp(rsvpDto: RsvpDto): Promise<{
        message: string;
        guest: {
            id: string;
            fullName: string;
            rsvpStatus: import(".prisma/client").$Enums.RsvpStatus;
        };
    }>;
    getQR(token: string): Promise<{
        qrToken: string;
        guestName: string;
        message: string;
    }>;
    getCalendar(token: string): Promise<{
        filename: string;
        content: string;
        mimeType: string;
    }>;
    private generateICS;
}
