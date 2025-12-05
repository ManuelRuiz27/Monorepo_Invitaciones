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
exports.DeliveryController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const client_1 = require("@prisma/client");
const delivery_service_1 = require("./delivery.service");
const send_batch_dto_1 = require("./dto/send-batch.dto");
let DeliveryController = class DeliveryController {
    deliveryService;
    constructor(deliveryService) {
        this.deliveryService = deliveryService;
    }
    sendBatch(sendBatchDto) {
        return this.deliveryService.sendBatch(sendBatchDto);
    }
    getBatchStatus(batchId) {
        return this.deliveryService.getBatchStatus(batchId);
    }
};
exports.DeliveryController = DeliveryController;
__decorate([
    (0, common_1.Post)('send'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER),
    (0, swagger_1.ApiOperation)({ summary: 'Send invitations in batch' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Batch delivery initiated successfully',
        schema: {
            example: {
                batchId: '550e8400-e29b-41d4-a716-446655440000',
                message: 'Batch delivery initiated for 50 invitations',
                count: 50,
                method: 'SMS',
                status: 'PROCESSING',
                invitations: [],
            },
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Some invitations not found' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [send_batch_dto_1.SendBatchDto]),
    __metadata("design:returntype", void 0)
], DeliveryController.prototype, "sendBatch", null);
__decorate([
    (0, common_1.Get)('status/:batchId'),
    (0, roles_decorator_1.Roles)(client_1.UserRole.PLANNER, client_1.UserRole.DIRECTOR_GLOBAL),
    (0, swagger_1.ApiOperation)({ summary: 'Get batch delivery status' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Batch status retrieved successfully',
        schema: {
            example: {
                batchId: '550e8400-e29b-41d4-a716-446655440000',
                status: 'COMPLETED',
                totalInvitations: 50,
                sentSuccessfully: 48,
                failed: 2,
                pending: 0,
                createdAt: '2025-12-05T15:00:00.000Z',
                completedAt: '2025-12-05T15:05:00.000Z',
                method: 'SMS',
            },
        },
    }),
    __param(0, (0, common_1.Param)('batchId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DeliveryController.prototype, "getBatchStatus", null);
exports.DeliveryController = DeliveryController = __decorate([
    (0, swagger_1.ApiTags)('delivery'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('delivery'),
    __metadata("design:paramtypes", [delivery_service_1.DeliveryService])
], DeliveryController);
//# sourceMappingURL=delivery.controller.js.map