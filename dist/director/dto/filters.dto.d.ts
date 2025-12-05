import { UserRole } from '@prisma/client';
export declare class FiltersDto {
    dateFrom?: string;
    dateTo?: string;
    plannerId?: string;
    role?: UserRole;
}
