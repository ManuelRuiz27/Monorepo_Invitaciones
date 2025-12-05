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
exports.ScannerService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let ScannerService = class ScannerService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async validateQR(dto) {
        const invitation = await this.prisma.invitation.findUnique({
            where: { qrToken: dto.qrToken },
            include: {
                guest: true,
                event: true,
            },
        });
        if (!invitation) {
            return {
                valid: false,
                status: client_1.ScanStatus.INVALID,
                message: 'QR inválido o no encontrado',
            };
        }
        if (invitation.eventId !== dto.eventId) {
            return {
                valid: false,
                status: client_1.ScanStatus.INVALID,
                message: 'QR no pertenece a este evento',
            };
        }
        const existingScan = await this.prisma.scan.findFirst({
            where: {
                qrToken: dto.qrToken,
                eventId: dto.eventId,
            },
        });
        if (existingScan) {
            return {
                valid: false,
                status: client_1.ScanStatus.DUPLICATE,
                guest: {
                    id: invitation.guest.id,
                    fullName: invitation.guest.fullName,
                    guestCount: invitation.guest.guestCount,
                    inviteType: 'STANDARD',
                },
                message: `Ya escaneado anteriormente a las ${existingScan.scannedAt.toLocaleTimeString('es-MX')}`,
            };
        }
        const scan = await this.prisma.scan.create({
            data: {
                qrToken: dto.qrToken,
                eventId: dto.eventId,
                scannedBy: dto.scannedBy,
                status: client_1.ScanStatus.VALID,
                scannedAt: new Date(dto.scannedAt),
            },
        });
        return {
            valid: true,
            status: client_1.ScanStatus.VALID,
            guest: {
                id: invitation.guest.id,
                fullName: invitation.guest.fullName,
                guestCount: invitation.guest.guestCount,
                inviteType: 'STANDARD',
            },
            scan: {
                id: scan.id,
                scannedAt: scan.scannedAt,
                scannedBy: scan.scannedBy,
            },
            message: 'Acceso permitido',
        };
    }
    async getScanHistory(eventId) {
        const scans = await this.prisma.scan.findMany({
            where: { eventId },
            include: {
                invitation: {
                    include: {
                        guest: true,
                    },
                },
            },
            orderBy: { scannedAt: 'desc' },
            take: 100,
        });
        return scans.map((scan) => ({
            id: scan.id,
            qrToken: scan.qrToken,
            eventId: scan.eventId,
            guestId: scan.invitation.guest.id,
            guestName: scan.invitation.guest.fullName,
            guestCount: scan.invitation.guest.guestCount,
            status: scan.status,
            scannedAt: scan.scannedAt,
            scannedBy: scan.scannedBy,
            synced: true,
        }));
    }
    async syncOfflineScans(dto) {
        const results = [];
        let synced = 0;
        let failed = 0;
        for (const offlineScan of dto.scans) {
            try {
                const result = await this.validateQR({
                    qrToken: offlineScan.qrToken,
                    eventId: offlineScan.eventId,
                    scannedBy: offlineScan.scannedBy,
                    scannedAt: offlineScan.scannedAt,
                });
                results.push({
                    localId: offlineScan.id,
                    serverId: result.scan?.id,
                    success: result.valid,
                    status: result.status,
                });
                if (result.valid)
                    synced++;
                else
                    failed++;
            }
            catch (error) {
                results.push({
                    localId: offlineScan.id,
                    success: false,
                    error: error.message,
                });
                failed++;
            }
        }
        return { synced, failed, results };
    }
};
exports.ScannerService = ScannerService;
exports.ScannerService = ScannerService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ScannerService);
//# sourceMappingURL=scanner.service.js.map