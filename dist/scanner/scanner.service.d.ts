import { PrismaService } from '../prisma/prisma.service';
import { ScanValidationDto } from './dto/scan-validation.dto';
export declare class ScannerService {
    private prisma;
    constructor(prisma: PrismaService);
    validateQR(dto: ScanValidationDto): Promise<{
        valid: boolean;
        status: "INVALID";
        message: string;
        guest?: undefined;
        scan?: undefined;
        let?: undefined;
        synced?: undefined;
        failed?: undefined;
        for?: undefined;
        ""?: undefined;
        results?: undefined;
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
        let?: undefined;
        synced?: undefined;
        failed?: undefined;
        for?: undefined;
        ""?: undefined;
        results?: undefined;
    } | {
        [x: number]: any;
        valid: boolean;
        status: "VALID";
        guest: {
            id: string;
            fullName: string;
            guestCount: number;
            inviteType: string;
        };
        scan: boolean;
        let: any;
        synced: number;
        failed: number;
        for(: any, offlineScan: any, of: any, dto: any): any;
        "": any;
        message?: undefined;
        results?: undefined;
    } | {
        synced: any;
        failed: any;
        results: any;
        valid?: undefined;
        status?: undefined;
        message?: undefined;
        guest?: undefined;
        scan?: undefined;
        let?: undefined;
        for?: undefined;
        ""?: undefined;
    }>;
}
