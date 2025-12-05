import {
    Controller,
    Get,
    Post,
    Body,
    Param,
    UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiResponse, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@prisma/client';
import { ScannerService } from './scanner.service';
import { ScanValidationDto } from './dto/scan-validation.dto';
import { SyncScansDto } from './dto/sync-scans.dto';

@ApiTags('scanner')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('scanner')
export class ScannerController {
    constructor(private readonly scannerService: ScannerService) { }

    @Post('validate')
    @Throttle({ default: { limit: 200, ttl: 60000 } }) // 200 scans per minute
    @Roles(UserRole.STAFF, UserRole.PLANNER)
    @ApiOperation({ summary: 'Validate QR code and register scan' })
    @ApiResponse({
        status: 200,
        description: 'QR validated successfully',
        schema: {
            example: {
                valid: true,
                status: 'VALID',
                guest: {
                    id: '550e8400-e29b-41d4-a716-446655440000',
                    fullName: 'Juan Pérez',
                    guestCount: 2,
                    inviteType: 'STANDARD',
                },
                scan: {
                    id: '550e8400-e29b-41d4-a716-446655440001',
                    scannedAt: '2025-12-05T15:00:00.000Z',
                    scannedBy: '550e8400-e29b-41d4-a716-446655440002',
                },
                message: 'Acceso permitido',
            },
        },
    })
    description: 'Scans synced successfully',
    schema: {
        example: {
            synced: 45,
            failed: 5,
            results: [],
        },
    },
})
sync(@Body() dto: SyncScansDto) {
    return this.scannerService.syncOfflineScans(dto);
}
}
