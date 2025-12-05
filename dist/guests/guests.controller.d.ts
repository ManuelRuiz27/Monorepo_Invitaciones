import { GuestsService } from './guests.service';
import { CreateGuestDto } from './dto/create-guest.dto';
import { UpdateGuestDto } from './dto/update-guest.dto';
import { BulkUploadDto } from './dto/bulk-upload.dto';
export declare class GuestsController {
    private readonly guestsService;
    constructor(guestsService: GuestsService);
    create(eventId: string, createGuestDto: CreateGuestDto): Promise<{
        email: string | null;
        id: string;
        fullName: string;
        createdAt: Date;
        updatedAt: Date;
        eventId: string;
        phone: string | null;
        guestCount: number;
        rsvpStatus: import(".prisma/client").$Enums.RsvpStatus;
    }>;
    bulkCreate(eventId: string, bulkUploadDto: BulkUploadDto): Promise<{
        message: string;
        count: number;
        guests: {
            email: string | null;
            id: string;
            fullName: string;
            createdAt: Date;
            updatedAt: Date;
            eventId: string;
            phone: string | null;
            guestCount: number;
            rsvpStatus: import(".prisma/client").$Enums.RsvpStatus;
        }[];
    }>;
    findAll(eventId: string): Promise<{
        email: string | null;
        id: string;
        fullName: string;
        createdAt: Date;
        updatedAt: Date;
        eventId: string;
        phone: string | null;
        guestCount: number;
        rsvpStatus: import(".prisma/client").$Enums.RsvpStatus;
    }[]>;
    getStats(eventId: string): Promise<{
        totalGuests: number;
        confirmedGuests: number;
        pendingGuests: number;
        declinedGuests: number;
        totalGuestCount: number;
    }>;
    findOne(id: string): Promise<{
        event: {
            id: string;
            name: string;
            date: Date;
        };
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
    } & {
        email: string | null;
        id: string;
        fullName: string;
        createdAt: Date;
        updatedAt: Date;
        eventId: string;
        phone: string | null;
        guestCount: number;
        rsvpStatus: import(".prisma/client").$Enums.RsvpStatus;
    }>;
    update(id: string, updateGuestDto: UpdateGuestDto): Promise<{
        email: string | null;
        id: string;
        fullName: string;
        createdAt: Date;
        updatedAt: Date;
        eventId: string;
        phone: string | null;
        guestCount: number;
        rsvpStatus: import(".prisma/client").$Enums.RsvpStatus;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
