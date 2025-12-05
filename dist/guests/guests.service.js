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
exports.GuestsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let GuestsService = class GuestsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(eventId, createGuestDto) {
        const event = await this.prisma.event.findUnique({
            where: { id: eventId },
        });
        if (!event) {
            throw new common_1.NotFoundException(`Event with ID ${eventId} not found`);
        }
        const guest = await this.prisma.guest.create({
            data: {
                ...createGuestDto,
                eventId,
            },
        });
        return guest;
    }
    async bulkCreate(eventId, bulkUploadDto) {
        const event = await this.prisma.event.findUnique({
            where: { id: eventId },
        });
        if (!event) {
            throw new common_1.NotFoundException(`Event with ID ${eventId} not found`);
        }
        const guests = await this.prisma.$transaction(bulkUploadDto.guests.map((guestDto) => this.prisma.guest.create({
            data: {
                ...guestDto,
                eventId,
            },
        })));
        return {
            message: `Successfully created ${guests.length} guests`,
            count: guests.length,
            guests,
        };
    }
    async findAll(eventId) {
        const guests = await this.prisma.guest.findMany({
            where: { eventId },
            orderBy: {
                createdAt: 'desc',
            },
        });
        return guests;
    }
    async findOne(id) {
        const guest = await this.prisma.guest.findUnique({
            where: { id },
            include: {
                event: {
                    select: {
                        id: true,
                        name: true,
                        date: true,
                    },
                },
                invitations: true,
            },
        });
        if (!guest) {
            throw new common_1.NotFoundException(`Guest with ID ${id} not found`);
        }
        return guest;
    }
    async update(id, updateGuestDto) {
        await this.findOne(id);
        const guest = await this.prisma.guest.update({
            where: { id },
            data: updateGuestDto,
        });
        return guest;
    }
    async remove(id) {
        await this.findOne(id);
        await this.prisma.guest.delete({
            where: { id },
        });
        return { message: 'Guest deleted successfully' };
    }
    async getGuestStats(eventId) {
        const totalGuests = await this.prisma.guest.count({
            where: { eventId },
        });
        const confirmedGuests = await this.prisma.guest.count({
            where: {
                eventId,
                rsvpStatus: 'CONFIRMED',
            },
        });
        const pendingGuests = await this.prisma.guest.count({
            where: {
                eventId,
                rsvpStatus: 'PENDING',
            },
        });
        const declinedGuests = await this.prisma.guest.count({
            where: {
                eventId,
                rsvpStatus: 'DECLINED',
            },
        });
        const totalGuestCount = await this.prisma.guest.aggregate({
            where: { eventId },
            _sum: {
                guestCount: true,
            },
        });
        return {
            totalGuests,
            confirmedGuests,
            pendingGuests,
            declinedGuests,
            totalGuestCount: totalGuestCount._sum.guestCount || 0,
        };
    }
    parseCSV(csvData) {
        const lines = csvData.trim().split('\n');
        if (lines.length < 2) {
            throw new common_1.BadRequestException('CSV file is empty or invalid');
        }
        const dataLines = lines.slice(1);
        const guests = dataLines.map((line, index) => {
            const [fullName, phone, email, guestCount] = line.split(',').map(s => s.trim());
            if (!fullName) {
                throw new common_1.BadRequestException(`Row ${index + 2}: fullName is required`);
            }
            const count = parseInt(guestCount) || 1;
            if (count < 1 || count > 10) {
                throw new common_1.BadRequestException(`Row ${index + 2}: guestCount must be between 1 and 10`);
            }
            return {
                fullName,
                phone: phone || undefined,
                email: email || undefined,
                guestCount: count,
            };
        });
        return guests;
    }
};
exports.GuestsService = GuestsService;
exports.GuestsService = GuestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GuestsService);
//# sourceMappingURL=guests.service.js.map