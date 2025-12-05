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
exports.RsvpController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const client_1 = require("@prisma/client");
const rsvp_service_1 = require("./rsvp.service");
const rsvp_config_dto_1 = require("./dto/rsvp-config.dto");
let RsvpController = class RsvpController {
    rsvpService;
    constructor(rsvpService) {
        this.rsvpService = rsvpService;
    }
    getConfig(eventId) {
        return this.rsvpService.getConfig(eventId);
    }
    createConfig(configDto) {
        return this.rsvpService.createConfig(configDto);
    }
    getConfirmations(eventId) {
        return this.rsvpService.getConfirmations(eventId);
    }
};
exports.RsvpController = RsvpController;
__decorate([
    (0, common_1.Get)('events/:eventId/rsvp-config'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER, client_1.UserRole.DIRECTOR_GLOBAL),
    (0, swagger_1.ApiOperation)({ summary: 'Get RSVP configuration for an event' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'RSVP config retrieved successfully',
        schema: {
            example: {
                eventId: '550e8400-e29b-41d4-a716-446655440000',
                enabled: true,
                deadline: '2025-12-20T23:59:59.999Z',
                message: 'Por favor confirma tu asistencia',
                allowPlusOnes: true,
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Event not found' }),
    __param(0, (0, common_1.Param)('eventId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RsvpController.prototype, "getConfig", null);
__decorate([
    (0, common_1.Post)('events/:eventId/rsvp-config'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER),
    (0, swagger_1.ApiOperation)({ summary: 'Create/Update RSVP configuration' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'RSVP config created successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Event not found' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [rsvp_config_dto_1.RsvpConfigDto]),
    __metadata("design:returntype", void 0)
], RsvpController.prototype, "createConfig", null);
__decorate([
    (0, common_1.Get)('events/:eventId/confirmations'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER, client_1.UserRole.DIRECTOR_GLOBAL),
    (0, swagger_1.ApiOperation)({ summary: 'Get RSVP confirmations list' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Confirmations retrieved successfully',
        schema: {
            example: {
                eventId: '550e8400-e29b-41d4-a716-446655440000',
                total: 150,
                confirmed: 120,
                declined: 10,
                pending: 20,
                confirmationRate: 80.0,
                guests: [],
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Event not found' }),
    __param(0, (0, common_1.Param)('eventId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RsvpController.prototype, "getConfirmations", null);
exports.RsvpController = RsvpController = __decorate([
    (0, swagger_1.ApiTags)('rsvp'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [rsvp_service_1.RsvpService])
], RsvpController);
//# sourceMappingURL=rsvp.controller.js.map