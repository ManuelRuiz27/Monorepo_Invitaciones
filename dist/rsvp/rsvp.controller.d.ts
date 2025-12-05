import { RsvpService } from './rsvp.service';
import { RsvpConfigDto } from './dto/rsvp-config.dto';
export declare class RsvpController {
    private readonly rsvpService;
    constructor(rsvpService: RsvpService);
    getConfig(eventId: string): Promise<{
        eventId: string;
        enabled: boolean;
        deadline: Date;
        message: string;
        allowPlusOnes: boolean;
    }>;
    createConfig(configDto: RsvpConfigDto): Promise<{
        createdAt: Date;
        eventId: string;
        enabled: boolean;
        deadline?: string;
        message?: string;
        allowPlusOnes: boolean;
        id: string;
    }>;
    getConfirmations(eventId: string): Promise<{
        eventId: string;
        total: number;
        confirmed: number;
        declined: number;
        pending: number;
        confirmationRate: number;
        guests: {
            id: string;
            fullName: string;
            email: string | null;
            phone: string | null;
            guestCount: number;
            rsvpStatus: import(".prisma/client").$Enums.RsvpStatus;
            updatedAt: Date;
        }[];
    }>;
}
