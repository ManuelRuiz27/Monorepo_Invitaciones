import { Controller, Post, Get, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@prisma/client';
import { DeliveryService } from './delivery.service';
import { SendBatchDto } from './dto/send-batch.dto';

@ApiTags('delivery')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('delivery')
export class DeliveryController {
    constructor(private readonly deliveryService: DeliveryService) { }

    @Post('send')
    @Roles(UserRole.PLANNER)
    @ApiOperation({ summary: 'Send invitations in batch' })
    @ApiResponse({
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
    })
    @ApiResponse({ status: 404, description: 'Some invitations not found' })
    sendBatch(@Body() sendBatchDto: SendBatchDto) {
        return this.deliveryService.sendBatch(sendBatchDto);
    }

    @Get('status/:batchId')
    @Roles(UserRole.PLANNER, UserRole.DIRECTOR_GLOBAL)
    @ApiOperation({ summary: 'Get batch delivery status' })
    @ApiResponse({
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
    })
    getBatchStatus(@Param('batchId') batchId: string) {
        return this.deliveryService.getBatchStatus(batchId);
    }
}
