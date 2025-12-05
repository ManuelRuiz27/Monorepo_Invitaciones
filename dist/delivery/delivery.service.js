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
exports.DeliveryService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const uuid_1 = require("uuid");
let DeliveryService = class DeliveryService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async sendBatch(sendBatchDto) {
        const invitations = await this.prisma.invitation.findMany({
            where: {
                id: { in: sendBatchDto.invitationIds },
            },
            include: {
                guest: true,
                event: true,
            },
        });
        if (invitations.length !== sendBatchDto.invitationIds.length) {
            throw new common_1.NotFoundException('Some invitations not found');
        }
        const batchId = (0, uuid_1.v4)();
        const method = sendBatchDto.method || 'SMS';
        const results = await this.prisma.$transaction(invitations.map((invitation) => this.prisma.invitation.update({
            where: { id: invitation.id },
            data: {
                status: 'SENT',
                sentAt: new Date(),
            },
        })));
        return {
            batchId,
            message: `Batch delivery initiated for ${results.length} invitations`,
            count: results.length,
            method,
            status: 'PROCESSING',
            invitations: results.map(inv => ({
                id: inv.id,
                qrToken: inv.qrToken,
                status: inv.status,
            })),
        };
    }
    async getBatchStatus(batchId) {
        return {
            batchId,
            status: 'COMPLETED',
            totalInvitations: 0,
            sentSuccessfully: 0,
            failed: 0,
            pending: 0,
            createdAt: new Date(),
            completedAt: new Date(),
            method: 'SMS',
        };
    }
};
exports.DeliveryService = DeliveryService;
exports.DeliveryService = DeliveryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DeliveryService);
//# sourceMappingURL=delivery.service.js.map