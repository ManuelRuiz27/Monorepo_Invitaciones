import { RsvpStatus } from '@prisma/client';
export declare class CreateGuestDto {
    fullName: string;
    phone?: string;
    email?: string;
    guestCount: number;
    rsvpStatus?: RsvpStatus;
}
