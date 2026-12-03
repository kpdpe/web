export interface CampaignUpdate {
  readonly update_id?: string;
  readonly id?: string;
  readonly create_date?: string;
  readonly name?: string;
  readonly description?: string;
}

export interface CampaignTeam {
  readonly team_id?: string;
  readonly id?: string;
  readonly campaign_id?: string;
  readonly account_id?: string;
  readonly campaign_name?: string;
  readonly create_date?: string;
  readonly create_date_str?: string;
  readonly name?: string;
  readonly captain_name?: string;
  readonly captain_email?: string;
  readonly tagline?: string;
  readonly message?: string;
  readonly has_target_goal?: boolean;
  readonly description?: string;
  readonly goal_amount?: number;
  readonly total_amount?: number;
}
