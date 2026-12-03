import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { CommunityService } from './community.service';

@Component({
  selector: 'app-community-accept-page',
  imports: [AccountWorkspaceHeaderComponent, ButtonModule, RouterLink],
  templateUrl: './community-accept.page.html',
  styleUrl: './community-accept.page.css',
})
export class CommunityAcceptPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly community = inject(CommunityService);
  readonly statusMessage = signal('Accepting community invitation...');

  ngOnInit(): void {
    const communityId =
      this.route.snapshot.queryParamMap.get('communityid') ??
      this.route.snapshot.queryParamMap.get('communityId') ??
      '';
    const ownerId =
      this.route.snapshot.queryParamMap.get('communityownerid') ??
      this.route.snapshot.queryParamMap.get('ownerid') ??
      '';
    const memberId =
      this.route.snapshot.queryParamMap.get('memberid') ??
      this.route.snapshot.queryParamMap.get('organizationid') ??
      '';
    if (!communityId || !ownerId || !memberId) {
      this.statusMessage.set('Community invitation information is missing.');
      return;
    }
    this.community
      .saveCommunityMember(ownerId, communityId, {
        account_id: ownerId,
        community_id: communityId,
        organization_id: memberId,
      })
      .subscribe({
        next: () => this.statusMessage.set('Community invitation accepted.'),
        error: () => this.statusMessage.set('Unable to accept this community invitation.'),
      });
  }
}
