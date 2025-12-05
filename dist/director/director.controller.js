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
exports.DirectorController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const client_1 = require("@prisma/client");
const director_service_1 = require("./director.service");
const filters_dto_1 = require("./dto/filters.dto");
let DirectorController = class DirectorController {
    directorService;
    constructor(directorService) {
        this.directorService = directorService;
    }
    getDashboard(filters) {
        return this.directorService.getDashboard(filters);
    }
    getPlanners() {
        return this.directorService.getPlanners();
    }
    async getPlannerDetail(id) {
        const planner = await this.directorService.getPlannerDetail(id);
        if (!planner) {
            throw new common_1.NotFoundException(`Planner with ID ${id} not found`);
        }
        return planner;
    }
    getPlannerMetrics(id) {
        return this.directorService.getPlannerMetrics(id);
    }
    getGlobalEvents(filters) {
        return this.directorService.getGlobalEvents(filters);
    }
    getStats() {
        return this.directorService.getStats();
    }
};
exports.DirectorController = DirectorController;
__decorate([
    (0, common_1.Get)('dashboard'),
    (0, swagger_1.ApiOperation)({ summary: 'Get global dashboard metrics' }),
    (0, swagger_1.ApiQuery)({ name: 'dateFrom', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'dateTo', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'plannerId', required: false }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Dashboard metrics retrieved successfully',
        schema: {
            example: {
                metrics: {
                    totalEvents: 150,
                    totalPlanners: 25,
                    totalGuests: 5000,
                    totalInvitations: 5000,
                    totalScans: 4200,
                    confirmedGuests: 4500,
                    attendanceRate: 84.0,
                    confirmationRate: 90.0,
                },
                recentEvents: [],
                topPlanners: [],
            },
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [filters_dto_1.FiltersDto]),
    __metadata("design:returntype", void 0)
], DirectorController.prototype, "getDashboard", null);
__decorate([
    (0, common_1.Get)('planners'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all planners' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Planners retrieved successfully',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DirectorController.prototype, "getPlanners", null);
__decorate([
    (0, common_1.Get)('planners/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get planner detail' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Planner detail retrieved successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Planner not found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DirectorController.prototype, "getPlannerDetail", null);
__decorate([
    (0, common_1.Get)('planners/:id/metrics'),
    (0, swagger_1.ApiOperation)({ summary: 'Get planner metrics' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Planner metrics retrieved successfully',
        schema: {
            example: {
                totalEvents: 10,
                totalGuests: 500,
                totalInvitations: 500,
                totalScans: 420,
                confirmedGuests: 450,
                attendanceRate: 84.0,
                confirmationRate: 90.0,
            },
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DirectorController.prototype, "getPlannerMetrics", null);
__decorate([
    (0, common_1.Get)('events'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all events (global view)' }),
    (0, swagger_1.ApiQuery)({ name: 'dateFrom', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'dateTo', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'plannerId', required: false }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Events retrieved successfully',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [filters_dto_1.FiltersDto]),
    __metadata("design:returntype", void 0)
], DirectorController.prototype, "getGlobalEvents", null);
__decorate([
    (0, common_1.Get)('stats'),
    (0, swagger_1.ApiOperation)({ summary: 'Get global statistics' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Statistics retrieved successfully',
        schema: {
            example: {
                totalUsers: 30,
                totalEvents: 150,
                totalGuests: 5000,
                totalInvitations: 5000,
                totalScans: 4200,
                eventsByMonth: [],
            },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DirectorController.prototype, "getStats", null);
exports.DirectorController = DirectorController = __decorate([
    (0, swagger_1.ApiTags)('director'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.UserRole.DIRECTOR_GLOBAL),
    (0, common_1.Controller)('director'),
    __metadata("design:paramtypes", [director_service_1.DirectorService])
], DirectorController);
//# sourceMappingURL=director.controller.js.map