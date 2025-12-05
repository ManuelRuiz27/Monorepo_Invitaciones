import { PrismaService } from '../prisma/prisma.service';
import { ScanValidationDto } from './dto/scan-validation.dto';
import { SyncScansDto } from './dto/sync-scans.dto';
import { ScanStatus } from '@prisma/client';
export declare class ScannerService {
    private prisma;
    constructor(prisma: PrismaService);
    validateQR(dto: ScanValidationDto): Promise<{
        valid: boolean;
        status: "INVALID";
        message: string;
        guest?: undefined;
        scan?: undefined;
    } | {
        valid: boolean;
        status: "DUPLICATE";
        guest: {
            id: string;
            fullName: string;
            guestCount: number;
            inviteType: string;
        };
        message: string;
        scan?: undefined;
    } | {
        valid: boolean;
        status: "VALID";
        guest: {
            id: string;
            fullName: string;
            guestCount: number;
            inviteType: string;
        };
        scan: {
            id: string;
            scannedAt: Date;
            scannedBy: string;
        };
        message: string;
    }>;
    getScanHistory(eventId: string): Promise<{
        id: string;
        qrToken: string;
        eventId: string;
        guestId: string;
        guestName: string;
        guestCount: number;
        status: import(".prisma/client").$Enums.ScanStatus;
        scannedAt: Date;
        scannedBy: string;
        synced: boolean;
    }[]>;
    syncOfflineScans(dto: SyncScansDto): Promise<{
        synced: number;
        failed: number;
        results: {
            localId: string;
            serverId?: string;
            success: boolean;
            status?: ScanStatus;
            error?: string;
        }[];
    }>;
}
