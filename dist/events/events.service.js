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
exports.EventsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let EventsService = class EventsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createEventDto) {
        const event = await this.prisma.event.create({
            data: {
                name: createEventDto.name,
                date: new Date(createEventDto.date),
                location: createEventDto.location,
                description: createEventDto.description,
                plannerId: createEventDto.plannerId,
            },
            include: {
                planner: {
                    select: {
                        id: true,
                        email: true,
                        fullName: true,
                    },
                },
            },
        });
        return event;
    }
    async findAll(plannerId) {
        const where = plannerId ? { plannerId, active: true } : { active: true };
        const events = await this.prisma.event.findMany({
            where,
            include: {
                planner: {
                    select: {
                        id: true,
                        email: true,
                        fullName: true,
                    },
                },
                _count: {
                    select: {
                        guests: true,
                        invitations: true,
                        scans: true,
                    },
                },
            },
            orderBy: {
                date: 'desc',
            },
        });
        return events;
    }
    async findOne(id, userId) {
        const event = await this.prisma.event.findUnique({
            where: { id },
            include: {
                planner: {
                    select: {
                        id: true,
                        email: true,
                        fullName: true,
                    },
                },
                _count: {
                    select: {
                        guests: true,
                        invitations: true,
                        scans: true,
                    },
                },
            },
        });
        if (!event) {
            throw new common_1.NotFoundException(`Event with ID ${id} not found`);
        }
        if (userId && event.plannerId !== userId) {
            throw new common_1.ForbiddenException('You do not have access to this event');
        }
        return event;
    }
    async update(id, updateEventDto, userId) {
        await this.findOne(id, userId);
        const updateData = {
            ...updateEventDto,
        };
        if (updateEventDto.date) {
            updateData.date = new Date(updateEventDto.date);
        }
        const event = await this.prisma.event.update({
            where: { id },
            data: updateData,
            include: {
                planner: {
                    select: {
                        id: true,
                        email: true,
                        fullName: true,
                    },
                },
            },
        });
        return event;
    }
    async remove(id, userId) {
        await this.findOne(id, userId);
        const event = await this.prisma.event.update({
            where: { id },
            data: { active: false },
        });
        return { message: 'Event deleted successfully', event };
    }
    async getEventStats(eventId) {
        const stats = await this.prisma.event.findUnique({
            where: { id: eventId },
            select: {
                _count: {
                    select: {
                        guests: true,
                        invitations: true,
                        scans: true,
                    },
                },
            },
        });
        if (!stats) {
            throw new common_1.NotFoundException(`Event with ID ${eventId} not found`);
        }
        const confirmedGuests = await this.prisma.guest.count({
            where: {
                eventId,
                rsvpStatus: 'CONFIRMED',
            },
        });
        return {
            totalGuests: stats._count.guests,
            totalInvitations: stats._count.invitations,
            totalScans: stats._count.scans,
            confirmedGuests,
        };
    }
};
exports.EventsService = EventsService;
exports.EventsService = EventsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EventsService);
//# sourceMappingURL=events.service.js.map