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
exports.GuestService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let GuestService = class GuestService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getInvitation(token) {
        const invitation = await this.prisma.invitation.findUnique({
            where: { qrToken: token },
            include: {
                guest: true,
                event: {
                    select: {
                        id: true,
                        name: true,
                        date: true,
                        location: true,
                        description: true,
                    },
                },
            },
        });
        if (!invitation) {
            throw new common_1.NotFoundException(`Invitation with token ${token} not found`);
        }
        return {
            invitation: {
                id: invitation.id,
                qrToken: invitation.qrToken,
                status: invitation.status,
            },
            guest: {
                id: invitation.guest.id,
                fullName: invitation.guest.fullName,
                guestCount: invitation.guest.guestCount,
                rsvpStatus: invitation.guest.rsvpStatus,
            },
            event: invitation.event,
        };
    }
    async confirmRsvp(rsvpDto) {
        const invitation = await this.prisma.invitation.findUnique({
            where: { qrToken: rsvpDto.qrToken },
            include: {
                guest: true,
            },
        });
        if (!invitation) {
            throw new common_1.NotFoundException(`Invitation with token ${rsvpDto.qrToken} not found`);
        }
        const updatedGuest = await this.prisma.guest.update({
            where: { id: invitation.guestId },
            data: {
                rsvpStatus: rsvpDto.status,
            },
        });
        return {
            message: 'RSVP confirmed successfully',
            guest: {
                id: updatedGuest.id,
                fullName: updatedGuest.fullName,
                rsvpStatus: updatedGuest.rsvpStatus,
            },
        };
    }
    async getQR(token) {
        const invitation = await this.prisma.invitation.findUnique({
            where: { qrToken: token },
            include: {
                guest: {
                    select: {
                        fullName: true,
                        rsvpStatus: true,
                    },
                },
            },
        });
        if (!invitation) {
            throw new common_1.NotFoundException(`Invitation with token ${token} not found`);
        }
        if (invitation.guest.rsvpStatus !== 'CONFIRMED') {
            throw new common_1.NotFoundException('QR code only available for confirmed guests');
        }
        return {
            qrToken: invitation.qrToken,
            guestName: invitation.guest.fullName,
            message: 'QR code retrieved successfully',
        };
    }
    async getCalendar(token) {
        const invitation = await this.prisma.invitation.findUnique({
            where: { qrToken: token },
            include: {
                event: true,
                guest: {
                    select: {
                        fullName: true,
                    },
                },
            },
        });
        if (!invitation) {
            throw new common_1.NotFoundException(`Invitation with token ${token} not found`);
        }
        const icsContent = this.generateICS(invitation);
        return {
            filename: `${invitation.event.name.replace(/\s+/g, '_')}.ics`,
            content: icsContent,
            mimeType: 'text/calendar',
        };
    }
    generateICS(invitation) {
        const event = invitation.event;
        const startDate = new Date(event.date);
        const endDate = new Date(startDate.getTime() + 4 * 60 * 60 * 1000);
        const formatDate = (date) => {
            return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
        };
        const icsLines = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Monotickets//Event Calendar//ES',
            'CALSCALE:GREGORIAN',
            'METHOD:PUBLISH',
            'BEGIN:VEVENT',
            `UID:${invitation.id}@monotickets.com`,
            `DTSTAMP:${formatDate(new Date())}`,
            `DTSTART:${formatDate(startDate)}`,
            `DTEND:${formatDate(endDate)}`,
            `SUMMARY:${event.name}`,
            `DESCRIPTION:${event.description || 'Evento especial'}`,
            `LOCATION:${event.location || 'Por confirmar'}`,
            'STATUS:CONFIRMED',
            'SEQUENCE:0',
            'END:VEVENT',
            'END:VCALENDAR',
        ];
        return icsLines.join('\r\n');
    }
};
exports.GuestService = GuestService;
exports.GuestService = GuestService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GuestService);
//# sourceMappingURL=guest.service.js.map