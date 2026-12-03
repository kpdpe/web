export interface SpotlightItem {
  readonly organization_category?: string;
  readonly location?: string;
  readonly organization_name?: string;
  readonly image_url?: string;
  readonly video_url?: string;
  readonly donate_now_url?: string;
  readonly learn_more_url?: string;
  readonly donation_count?: number;
  readonly received_amount?: number;
  readonly has_target_goal?: boolean;
  readonly goal_amount?: number | null;
  readonly percent_goal?: number;
  readonly spotlight_item_id?: string;
  readonly type?: string;
  readonly category?: string;
  readonly campaign_id?: string;
  readonly campaign_name?: string;
  readonly headline_message?: string;
  readonly description?: string;
}

export interface SpotlightResponse {
  readonly headlines?: readonly SpotlightItem[];
  readonly causes?: readonly SpotlightItem[];
  readonly organizations?: readonly SpotlightItem[];
}

