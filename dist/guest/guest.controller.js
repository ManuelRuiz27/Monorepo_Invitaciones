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
exports.GuestController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const guest_service_1 = require("./guest.service");
const rsvp_dto_1 = require("./dto/rsvp.dto");
let GuestController = class GuestController {
    guestService;
    constructor(guestService) {
        this.guestService = guestService;
    }
    getInvitation(token) {
        return this.guestService.getInvitation(token);
    }
    confirmRsvp(rsvpDto) {
        return this.guestService.confirmRsvp(rsvpDto);
    }
    getQR(token) {
        return this.guestService.getQR(token);
    }
    async getCalendar(token, res) {
        const calendar = await this.guestService.getCalendar(token);
        res.setHeader('Content-Type', calendar.mimeType);
        res.setHeader('Content-Disposition', `attachment; filename="${calendar.filename}"`);
        res.send(calendar.content);
    }
};
exports.GuestController = GuestController;
__decorate([
    (0, common_1.Get)('invitation/:token'),
    (0, swagger_1.ApiOperation)({ summary: 'Get invitation details (public)' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Invitation retrieved successfully',
        schema: {
            example: {
                invitation: {
                    id: '550e8400-e29b-41d4-a716-446655440000',
                    qrToken: 'EV-550E8400-E29B41D4-ABC123-DEF456',
                    status: 'SENT',
                },
                guest: {
                    id: '550e8400-e29b-41d4-a716-446655440001',
                    fullName: 'Juan Pérez',
                    guestCount: 2,
                    rsvpStatus: 'PENDING',
                },
                event: {
                    id: '550e8400-e29b-41d4-a716-446655440002',
                    name: 'Boda de Juan y María',
                    date: '2025-12-25T18:00:00.000Z',
                    location: 'Jardín Las Rosas, CDMX',
                    description: 'Celebración de nuestra boda',
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Invitation not found' }),
    __param(0, (0, common_1.Param)('token')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], GuestController.prototype, "getInvitation", null);
__decorate([
    (0, common_1.Post)('rsvp'),
    (0, swagger_1.ApiOperation)({ summary: 'Confirm RSVP (public)' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'RSVP confirmed successfully',
        schema: {
            example: {
                message: 'RSVP confirmed successfully',
                guest: {
                    id: '550e8400-e29b-41d4-a716-446655440001',
                    fullName: 'Juan Pérez',
                    rsvpStatus: 'CONFIRMED',
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Invitation not found' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [rsvp_dto_1.RsvpDto]),
    __metadata("design:returntype", void 0)
], GuestController.prototype, "confirmRsvp", null);
__decorate([
    (0, common_1.Get)('qr/:token'),
    (0, swagger_1.ApiOperation)({ summary: 'Get QR code (public, only for confirmed guests)' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'QR code retrieved successfully',
        schema: {
            example: {
                qrToken: 'EV-550E8400-E29B41D4-ABC123-DEF456',
                guestName: 'Juan Pérez',
                message: 'QR code retrieved successfully',
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'QR code not available' }),
    __param(0, (0, common_1.Param)('token')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], GuestController.prototype, "getQR", null);
__decorate([
    (0, common_1.Get)('calendar/:token'),
    (0, swagger_1.ApiOperation)({ summary: 'Download calendar file .ics (public)' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Calendar file generated successfully',
        headers: {
            'Content-Type': {
                description: 'text/calendar',
            },
            'Content-Disposition': {
                description: 'attachment; filename="event.ics"',
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Invitation not found' }),
    __param(0, (0, common_1.Param)('token')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], GuestController.prototype, "getCalendar", null);
exports.GuestController = GuestController = __decorate([
    (0, swagger_1.ApiTags)('guest'),
    (0, common_1.Controller)('guest'),
    __metadata("design:paramtypes", [guest_service_1.GuestService])
], GuestController);
//# sourceMappingURL=guest.controller.js.map