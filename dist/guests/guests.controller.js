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
exports.GuestsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const client_1 = require("@prisma/client");
const guests_service_1 = require("./guests.service");
const create_guest_dto_1 = require("./dto/create-guest.dto");
const update_guest_dto_1 = require("./dto/update-guest.dto");
const bulk_upload_dto_1 = require("./dto/bulk-upload.dto");
let GuestsController = class GuestsController {
    guestsService;
    constructor(guestsService) {
        this.guestsService = guestsService;
    }
    create(eventId, createGuestDto) {
        return this.guestsService.create(eventId, createGuestDto);
    }
    bulkCreate(eventId, bulkUploadDto) {
        return this.guestsService.bulkCreate(eventId, bulkUploadDto);
    }
    findAll(eventId) {
        return this.guestsService.findAll(eventId);
    }
    getStats(eventId) {
        return this.guestsService.getGuestStats(eventId);
    }
    findOne(id) {
        return this.guestsService.findOne(id);
    }
    update(id, updateGuestDto) {
        return this.guestsService.update(id, updateGuestDto);
    }
    remove(id) {
        return this.guestsService.remove(id);
    }
};
exports.GuestsController = GuestsController;
__decorate([
    (0, common_1.Post)('events/:eventId/guests'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new guest for an event' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Guest created successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Event not found' }),
    __param(0, (0, common_1.Param)('eventId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_guest_dto_1.CreateGuestDto]),
    __metadata("design:returntype", void 0)
], GuestsController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('events/:eventId/guests/bulk'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER),
    (0, swagger_1.ApiOperation)({ summary: 'Bulk create guests (CSV upload)' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Guests created successfully',
        schema: {
            example: {
                message: 'Successfully created 50 guests',
                count: 50,
                guests: [],
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid CSV data' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Event not found' }),
    __param(0, (0, common_1.Param)('eventId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, bulk_upload_dto_1.BulkUploadDto]),
    __metadata("design:returntype", void 0)
], GuestsController.prototype, "bulkCreate", null);
__decorate([
    (0, common_1.Get)('events/:eventId/guests'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER, client_1.UserRole.DIRECTOR_GLOBAL),
    (0, swagger_1.ApiOperation)({ summary: 'Get all guests for an event' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Guests retrieved successfully',
    }),
    __param(0, (0, common_1.Param)('eventId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], GuestsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('events/:eventId/guests/stats'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER, client_1.UserRole.DIRECTOR_GLOBAL),
    (0, swagger_1.ApiOperation)({ summary: 'Get guest statistics for an event' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Guest stats retrieved successfully',
        schema: {
            example: {
                totalGuests: 150,
                confirmedGuests: 120,
                pendingGuests: 25,
                declinedGuests: 5,
                totalGuestCount: 300,
            },
        },
    }),
    __param(0, (0, common_1.Param)('eventId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], GuestsController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)('guests/:id'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER, client_1.UserRole.DIRECTOR_GLOBAL),
    (0, swagger_1.ApiOperation)({ summary: 'Get guest by ID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Guest retrieved successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Guest not found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], GuestsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)('guests/:id'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER),
    (0, swagger_1.ApiOperation)({ summary: 'Update guest' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Guest updated successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Guest not found' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_guest_dto_1.UpdateGuestDto]),
    __metadata("design:returntype", void 0)
], GuestsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('guests/:id'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER),
    (0, swagger_1.ApiOperation)({ summary: 'Delete guest' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Guest deleted successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Guest not found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], GuestsController.prototype, "remove", null);
exports.GuestsController = GuestsController = __decorate([
    (0, swagger_1.ApiTags)('guests'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [guests_service_1.GuestsService])
], GuestsController);
//# sourceMappingURL=guests.controller.js.map