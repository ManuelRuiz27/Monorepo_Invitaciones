declare class OfflineScanDto {
    id: string;
    qrToken: string;
    eventId: string;
    scannedBy: string;
    scannedAt: string;
}
export declare class SyncScansDto {
    scans: OfflineScanDto[];
}
export {};
