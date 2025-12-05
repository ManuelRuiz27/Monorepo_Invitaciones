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
exports.InvitationsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const client_1 = require("@prisma/client");
const invitations_service_1 = require("./invitations.service");
const generate_invitations_dto_1 = require("./dto/generate-invitations.dto");
const send_invitations_dto_1 = require("./dto/send-invitations.dto");
let InvitationsController = class InvitationsController {
    invitationsService;
    constructor(invitationsService) {
        this.invitationsService = invitationsService;
    }
    generate(eventId, generateDto) {
        return this.invitationsService.generate(eventId, generateDto);
    }
    findAll(eventId) {
        return this.invitationsService.findAll(eventId);
    }
    getStats(eventId) {
        return this.invitationsService.getInvitationStats(eventId);
    }
    findOne(id) {
        return this.invitationsService.findOne(id);
    }
    findByQRToken(qrToken) {
        return this.invitationsService.findByQRToken(qrToken);
    }
    send(sendDto) {
        return this.invitationsService.send(sendDto);
    }
};
exports.InvitationsController = InvitationsController;
__decorate([
    (0, common_1.Post)('events/:eventId/invitations/generate'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER),
    (0, swagger_1.ApiOperation)({ summary: 'Generate invitations for guests' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Invitations generated successfully',
        schema: {
            example: {
                message: 'Successfully generated 50 invitations',
                count: 50,
                invitations: [],
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid request or guests already have invitations' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Event not found' }),
    __param(0, (0, common_1.Param)('eventId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, generate_invitations_dto_1.GenerateInvitationsDto]),
    __metadata("design:returntype", void 0)
], InvitationsController.prototype, "generate", null);
__decorate([
    (0, common_1.Get)('events/:eventId/invitations'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER, client_1.UserRole.DIRECTOR_GLOBAL),
    (0, swagger_1.ApiOperation)({ summary: 'Get all invitations for an event' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Invitations retrieved successfully',
    }),
    __param(0, (0, common_1.Param)('eventId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], InvitationsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('events/:eventId/invitations/stats'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER, client_1.UserRole.DIRECTOR_GLOBAL),
    (0, swagger_1.ApiOperation)({ summary: 'Get invitation statistics for an event' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Invitation stats retrieved successfully',
        schema: {
            example: {
                totalInvitations: 150,
                sentInvitations: 120,
                deliveredInvitations: 100,
                pendingInvitations: 30,
                failedInvitations: 0,
            },
        },
    }),
    __param(0, (0, common_1.Param)('eventId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], InvitationsController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)('invitations/:id'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER, client_1.UserRole.DIRECTOR_GLOBAL),
    (0, swagger_1.ApiOperation)({ summary: 'Get invitation by ID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Invitation retrieved successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Invitation not found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], InvitationsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)('invitations/qr/:qrToken'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER, client_1.UserRole.DIRECTOR_GLOBAL, client_1.UserRole.STAFF),
    (0, swagger_1.ApiOperation)({ summary: 'Get invitation by QR token (public)' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Invitation retrieved successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Invitation not found' }),
    __param(0, (0, common_1.Param)('qrToken')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], InvitationsController.prototype, "findByQRToken", null);
__decorate([
    (0, common_1.Post)('invitations/send'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER),
    (0, swagger_1.ApiOperation)({ summary: 'Send invitations via SMS/Email/WhatsApp' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Invitations sent successfully',
        schema: {
            example: {
                message: 'Successfully sent 50 invitations',
                count: 50,
                method: 'SMS',
                invitations: [],
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid request' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [send_invitations_dto_1.SendInvitationsDto]),
    __metadata("design:returntype", void 0)
], InvitationsController.prototype, "send", null);
exports.InvitationsController = InvitationsController = __decorate([
    (0, swagger_1.ApiTags)('invitations'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [invitations_service_1.InvitationsService])
], InvitationsController);
//# sourceMappingURL=invitations.controller.js.map