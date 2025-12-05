import { ScannerService } from './scanner.service';
export declare class ScannerController {
    private readonly scannerService;
    constructor(scannerService: ScannerService);
    description: 'Scans synced successfully';
    schema: {
        example: {
            synced: 45;
            failed: 5;
            results: [];
        };
    };
}
