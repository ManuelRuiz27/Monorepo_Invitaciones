import { InvitationsService } from './invitations.service';
export declare class InvitationsController {
    private readonly invitationsService;
    constructor(invitationsService: InvitationsService);
    generate(eventId: string, description: 'Invitation stats retrieved successfully', schema: {
        example: {
            totalInvitations: 150;
            sentInvitations: 120;
            deliveredInvitations: 100;
            pendingInvitations: 30;
            failedInvitations: 0;
        };
    }): any;
}
