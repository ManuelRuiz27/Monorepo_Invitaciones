import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
export declare class EventsController {
    private readonly eventsService;
    constructor(eventsService: EventsService);
    create(createEventDto: CreateEventDto): Promise<{
        planner: {
            email: string;
            id: string;
            fullName: string;
        };
    } & {
        description: string | null;
        id: string;
        active: boolean;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        date: Date;
        location: string | null;
        plannerId: string;
    }>;
    findAll(plannerId?: string): Promise<({
        planner: {
            email: string;
            id: string;
            fullName: string;
        };
        _count: {
            scans: number;
            invitations: number;
            guests: number;
        };
    } & {
        description: string | null;
        id: string;
        active: boolean;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        date: Date;
        location: string | null;
        plannerId: string;
    })[]>;
    findOne(id: string): Promise<{
        planner: {
            email: string;
            id: string;
            fullName: string;
        };
        _count: {
            scans: number;
            invitations: number;
            guests: number;
        };
    } & {
        description: string | null;
        id: string;
        active: boolean;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        date: Date;
        location: string | null;
        plannerId: string;
    }>;
    getStats(id: string): Promise<{
        totalGuests: number;
        totalInvitations: number;
        totalScans: number;
        confirmedGuests: number;
    }>;
    update(id: string, updateEventDto: UpdateEventDto): Promise<{
        planner: {
            email: string;
            id: string;
            fullName: string;
        };
    } & {
        description: string | null;
        id: string;
        active: boolean;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        date: Date;
        location: string | null;
        plannerId: string;
    }>;
    remove(id: string): Promise<{
        message: string;
        event: {
            description: string | null;
            id: string;
            active: boolean;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            date: Date;
            location: string | null;
            plannerId: string;
        };
    }>;
}
