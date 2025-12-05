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
exports.SendInvitationsDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class SendInvitationsDto {
    invitationIds;
    method;
}
exports.SendInvitationsDto = SendInvitationsDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Array of invitation IDs to send',
        example: ['550e8400-e29b-41d4-a716-446655440000'],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsUUID)('4', { each: true }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Array)
], SendInvitationsDto.prototype, "invitationIds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Delivery method',
        enum: ['SMS', 'EMAIL', 'WHATSAPP'],
        example: 'SMS',
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], SendInvitationsDto.prototype, "method", void 0);
//# sourceMappingURL=send-invitations.dto.js.map