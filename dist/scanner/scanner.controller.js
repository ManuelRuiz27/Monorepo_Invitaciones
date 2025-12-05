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
const sync_scans_dto_1 = require("./dto/sync-scans.dto");
let ScannerController = class ScannerController {
    scannerService;
    constructor(scannerService) {
        this.scannerService = scannerService;
    }
    description;
    schema;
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
    __metadata("design:type", String)
], ScannerController.prototype, "description", void 0);
exports.ScannerController = ScannerController = __decorate([
    (0, swagger_1.ApiTags)('scanner'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('scanner'),
    __metadata("design:paramtypes", [scanner_service_1.ScannerService])
], ScannerController);
sync(, dto, sync_scans_dto_1.SyncScansDto);
{
    return this.scannerService.syncOfflineScans(dto);
}
//# sourceMappingURL=scanner.controller.js.map