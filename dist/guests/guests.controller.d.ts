import { GuestsService } from './guests.service';
import { CreateGuestDto } from './dto/create-guest.dto';
export declare class GuestsController {
    private readonly guestsService;
    constructor(guestsService: GuestsService);
    create(eventId: string, createGuestDto: CreateGuestDto): any;
    bulkCreate(eventId: string, description: 'Guest stats retrieved successfully', schema: {
        example: {
            totalGuests: 150;
            confirmedGuests: 120;
            pendingGuests: 25;
            declinedGuests: 5;
            totalGuestCount: 300;
        };
    }): any;
}
