"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScannerController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const client_1 = require("@prisma/client");
const scanner_service_1 = require("./scanner.service");
const scan_validation_dto_1 = require("./dto/scan-validation.dto");
const sync_scans_dto_1 = require("./dto/sync-scans.dto");
let ScannerController = class ScannerController {
    scannerService;
    constructor(scannerService) {
        this.scannerService = scannerService;
    }
    validate(dto) {
        return this.scannerService.validateQR(dto);
    }
    getHistory(eventId) {
        return this.scannerService.getScanHistory(eventId);
    }
    sync(dto) {
        return this.scannerService.syncOfflineScans(dto);
    }
};
exports.ScannerController = ScannerController;
__decorate([
    (0, common_1.Post)('validate'),
    (0, throttler_1.Throttle)({ default: { limit: 200, ttl: 60000 } }),
    (0, roles_decorator_1.Roles)(client_1.UserRole.STAFF, client_1.UserRole.PLANNER),
    (0, swagger_1.ApiOperation)({ summary: 'Validate QR code and register scan' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'QR validated successfully',
        schema: {
            example: {
                valid: true,
                status: 'VALID',
                guest: {
                    id: '550e8400-e29b-41d4-a716-446655440000',
                    fullName: 'Juan Pérez',
                    guestCount: 2,
                    inviteType: 'STANDARD',
                },
                scan: {
                    id: '550e8400-e29b-41d4-a716-446655440001',
                    scannedAt: '2025-12-05T15:00:00.000Z',
                    scannedBy: '550e8400-e29b-41d4-a716-446655440002',
                },
                message: 'Acceso permitido',
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid QR or duplicate scan' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [scan_validation_dto_1.ScanValidationDto]),
    __metadata("design:returntype", void 0)
], ScannerController.prototype, "validate", null);
__decorate([
    (0, common_1.Get)('history/:eventId'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.STAFF, client_1.UserRole.PLANNER, client_1.UserRole.DIRECTOR_GLOBAL),
    (0, swagger_1.ApiOperation)({ summary: 'Get scan history for an event' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Scan history retrieved successfully',
    }),
    __param(0, (0, common_1.Param)('eventId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ScannerController.prototype, "getHistory", null);
__decorate([
    (0, common_1.Post)('sync'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.STAFF, client_1.UserRole.PLANNER),
    (0, swagger_1.ApiOperation)({ summary: 'Sync offline scans' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Scans synced successfully',
        schema: {
            example: {
                synced: 45,
                failed: 5,
                results: [],
            },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sync_scans_dto_1.SyncScansDto]),
    __metadata("design:returntype", void 0)
], ScannerController.prototype, "sync", null);
exports.ScannerController = ScannerController = __decorate([
    (0, swagger_1.ApiTags)('scanner'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('scanner'),
    __metadata("design:paramtypes", [scanner_service_1.ScannerService])
], ScannerController);
//# sourceMappingURL=scanner.controller.js.map