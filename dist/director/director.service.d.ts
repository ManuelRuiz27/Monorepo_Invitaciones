import { PrismaService } from '../prisma/prisma.service';
import { FiltersDto } from './dto/filters.dto';
export declare class DirectorService {
    private prisma;
    constructor(prisma: PrismaService);
    getDashboard(filters?: FiltersDto): Promise<{
        metrics: {
            totalEvents: number;
            totalPlanners: number;
            totalGuests: number;
            totalInvitations: number;
            totalScans: number;
            confirmedGuests: number;
            attendanceRate: number;
            confirmationRate: number;
        };
        recentEvents: ({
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
        })[];
        topPlanners: {
            id: string;
            fullName: string;
            email: string;
            eventsCount: number;
        }[];
    }>;
    getPlanners(): Promise<{
        id: string;
        fullName: string;
        email: string;
        role: import(".prisma/client").$Enums.UserRole;
        eventsCount: number;
        createdAt: Date;
    }[]>;
    getPlannerDetail(plannerId: string): Promise<{
        id: string;
        fullName: string;
        email: string;
        role: import(".prisma/client").$Enums.UserRole;
        createdAt: Date;
        events: ({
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
        })[];
        eventsCount: number;
    } | null>;
    getPlannerMetrics(plannerId: string): Promise<{
        totalEvents: number;
        totalGuests: number;
        totalInvitations: number;
        totalScans: number;
        confirmedGuests: number;
        attendanceRate: number;
        confirmationRate: number;
    }>;
    getGlobalEvents(filters?: FiltersDto): Promise<({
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
    getStats(): Promise<{
        totalUsers: number;
        totalEvents: number;
        totalGuests: number;
        totalInvitations: number;
        totalScans: number;
        eventsByMonth: (import(".prisma/client").Prisma.PickEnumerable<import(".prisma/client").Prisma.EventGroupByOutputType, "date"[]> & {
            _count: number;
        })[];
    }>;
}
