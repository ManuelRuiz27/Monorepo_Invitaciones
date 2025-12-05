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
var _a;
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
let GuestsController = class GuestsController {
    guestsService;
    constructor(guestsService) {
        this.guestsService = guestsService;
    }
    create(eventId, createGuestDto) {
        return this.guestsService.create(eventId, createGuestDto);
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
exports.GuestsController = GuestsController = __decorate([
    (0, swagger_1.ApiTags)('guests'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof guests_service_1.GuestsService !== "undefined" && guests_service_1.GuestsService) === "function" ? _a : Object])
], GuestsController);
getStats(, eventId, string);
{
    return this.guestsService.getGuestStats(eventId);
}
findOne(, id, string);
{
    return this.guestsService.findOne(id);
}
update(, id, string, , updateGuestDto, update_guest_dto_1.UpdateGuestDto);
{
    return this.guestsService.update(id, updateGuestDto);
}
remove(, id, string);
{
    return this.guestsService.remove(id);
}
//# sourceMappingURL=guests.controller.js.map