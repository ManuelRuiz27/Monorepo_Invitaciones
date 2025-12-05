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
exports.RsvpService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let RsvpService = class RsvpService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getConfig(eventId) {
        const event = await this.prisma.event.findUnique({
            where: { id: eventId },
        });
        if (!event) {
            throw new common_1.NotFoundException(`Event with ID ${eventId} not found`);
        }
        return {
            eventId,
            enabled: true,
            deadline: event.date,
            message: 'Por favor confirma tu asistencia',
            allowPlusOnes: true,
        };
    }
    async createConfig(configDto) {
        const event = await this.prisma.event.findUnique({
            where: { id: configDto.eventId },
        });
        if (!event) {
            throw new common_1.NotFoundException(`Event with ID ${configDto.eventId} not found`);
        }
        return {
            id: event.id,
            ...configDto,
            createdAt: new Date(),
        };
    }
    async getConfirmations(eventId) {
        const event = await this.prisma.event.findUnique({
            where: { id: eventId },
        });
        if (!event) {
            throw new common_1.NotFoundException(`Event with ID ${eventId} not found`);
        }
        const guests = await this.prisma.guest.findMany({
            where: { eventId },
            orderBy: { updatedAt: 'desc' },
        });
        const confirmed = guests.filter(g => g.rsvpStatus === 'CONFIRMED');
        const declined = guests.filter(g => g.rsvpStatus === 'DECLINED');
        const pending = guests.filter(g => g.rsvpStatus === 'PENDING');
        return {
            eventId,
            total: guests.length,
            confirmed: confirmed.length,
            declined: declined.length,
            pending: pending.length,
            confirmationRate: guests.length > 0 ? (confirmed.length / guests.length) * 100 : 0,
            guests: guests.map(g => ({
                id: g.id,
                fullName: g.fullName,
                email: g.email,
                phone: g.phone,
                guestCount: g.guestCount,
                rsvpStatus: g.rsvpStatus,
                updatedAt: g.updatedAt,
            })),
        };
    }
};
exports.RsvpService = RsvpService;
exports.RsvpService = RsvpService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RsvpService);
//# sourceMappingURL=rsvp.service.js.map