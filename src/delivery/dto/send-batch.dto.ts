import { IsArray, IsUUID, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SendBatchDto {
    @ApiProperty({
        description: 'Array of invitation IDs to send',
        example: ['550e8400-e29b-41d4-a716-446655440000'],
    })
    @IsArray()
    @IsUUID('4', { each: true })
    invitationIds: string[];

    @ApiPropertyOptional({
        description: 'Delivery method',
        enum: ['SMS', 'EMAIL', 'WHATSAPP'],
        example: 'SMS',
    })
    @IsOptional()
    @IsString()
    method?: string;

    @ApiPropertyOptional({
        description: 'Custom message template',
        example: 'Estás invitado a nuestro evento...',
    })
    @IsOptional()
    @IsString()
    message?: string;
}
