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
exports.InvitationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const uuid_1 = require("uuid");
let InvitationsService = class InvitationsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async generate(eventId, generateDto) {
        const event = await this.prisma.event.findUnique({
            where: { id: eventId },
        });
        if (!event) {
            throw new common_1.NotFoundException(`Event with ID ${eventId} not found`);
        }
        const guests = await this.prisma.guest.findMany({
            where: {
                id: { in: generateDto.guestIds },
                eventId,
            },
        });
        if (guests.length !== generateDto.guestIds.length) {
            throw new common_1.BadRequestException('Some guests not found or do not belong to this event');
        }
        const existingInvitations = await this.prisma.invitation.findMany({
            where: {
                guestId: { in: generateDto.guestIds },
                eventId,
            },
        });
        if (existingInvitations.length > 0) {
            throw new common_1.BadRequestException(`Some guests already have invitations: ${existingInvitations.map(i => i.guestId).join(', ')}`);
        }
        const invitations = await this.prisma.$transaction(guests.map((guest) => {
            const qrToken = this.generateQRToken(eventId, guest.id);
            return this.prisma.invitation.create({
                data: {
                    qrToken,
                    guestId: guest.id,
                    eventId,
                    status: 'PENDING',
                },
                include: {
                    guest: true,
                },
            });
        }));
        return {
            async findOne(id) {
                const invitation = await this.prisma.invitation.findUnique({
                    where: { id },
                    include: {
                        guest: true,
                        event: {
                            select: {
                                id: true,
                                name: true,
                                date: true,
                                location: true,
                            },
                        },
                    },
                });
                if (!invitation) {
                    throw new common_1.NotFoundException(`Invitation with ID ${id} not found`);
                }
                return invitation;
            },
            async findByQRToken(qrToken) {
                const invitation = await this.prisma.invitation.findUnique({
                    where: { qrToken },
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
                    throw new common_1.NotFoundException(`Invitation with QR token ${qrToken} not found`);
                }
                return invitation;
            },
            async send(sendDto) {
                const invitations = await this.prisma.invitation.findMany({
                    where: {
                        id: { in: sendDto.invitationIds },
                    },
                    include: {
                        guest: true,
                    },
                });
                if (invitations.length !== sendDto.invitationIds.length) {
                    throw new common_1.BadRequestException('Some invitations not found');
                }
                const updatedInvitations = await this.prisma.$transaction(invitations.map((invitation) => this.prisma.invitation.update({
                    where: { id: invitation.id },
                    data: {
                        status: 'SENT',
                        sentAt: new Date(),
                    },
                })));
                return {
                    message: `Successfully sent ${updatedInvitations.length} invitations`,
                    count: updatedInvitations.length,
                    method: sendDto.method || 'SMS',
                    invitations: updatedInvitations,
                };
            },
            async getInvitationStats(eventId) {
                const totalInvitations = await this.prisma.invitation.count({
                    where: { eventId },
                });
                const sentInvitations = await this.prisma.invitation.count({
                    where: {
                        eventId,
                        status: 'SENT',
                    },
                });
                const deliveredInvitations = await this.prisma.invitation.count({
                    where: {
                        eventId,
                        status: 'DELIVERED',
                    },
                });
                const pendingInvitations = await this.prisma.invitation.count({
                    where: {
                        eventId,
                        status: 'PENDING',
                    },
                });
                const failedInvitations = await this.prisma.invitation.count({
                    where: {
                        eventId,
                        status: 'FAILED',
                    },
                });
                return {
                    totalInvitations,
                    sentInvitations,
                    deliveredInvitations,
                    pendingInvitations,
                    failedInvitations,
                };
            },
            generateQRToken(eventId, guestId) {
                const uuid = (0, uuid_1.v4)();
                const timestamp = Date.now().toString(36);
                const eventPrefix = eventId.substring(0, 8);
                const guestPrefix = guestId.substring(0, 8);
                return `EV-${eventPrefix}-${guestPrefix}-${timestamp}-${uuid.substring(0, 8)}`.toUpperCase();
            }
        };
    }
};
exports.InvitationsService = InvitationsService;
exports.InvitationsService = InvitationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], InvitationsService);
//# sourceMappingURL=invitations.service.js.map