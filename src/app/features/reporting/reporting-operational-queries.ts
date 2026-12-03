import { dateString as sqlDate } from '../../shared/forms/calendar-date';
// SQL ported from Web origin/develop NewuiReportsComponent. Keep per-metric scopes distinct.
export interface OperationalReportCriteria {
  organizationId: string;
  startDate: Date;
  endDate: Date;
  campaignIds: readonly string[];
  channels: readonly string[];
}

function quote(value: string): string {
  return value.replaceAll("'", "''");
}

export function revenueSegmentationQuery(criteria: OperationalReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(transactiondate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(transactiondate AS DATE) <= CAST('${endDate}' AS DATE)`;
  return `with cte1 as ( select organizationid, giveamount, transactiondate , case when giveamount<= 20 then 'm' when giveamount > 20 and giveamount <= 100 then 'es' when giveamount > 100 and giveamount <= 250 then 's' when giveamount > 250 and giveamount <= 500 then 'ms' when giveamount > 500 and giveamount <= 1000 then 'l' when giveamount > 1000 then 'el' end as DonationCategory
    from public.vwcampaigndata ),cte2 as (select organizationid , date(transactiondate) transactiondate, round(sum(case when DonationCategory = 'm' then giveamount else 0 end),2) as Micro , round(sum(case when DonationCategory = 'es' then giveamount else 0 end),2) as ExtraSmall , round(sum(case when DonationCategory = 's' then giveamount else 0 end),2) as Small , round(sum(case when DonationCategory = 'ms' then giveamount else 0 end),2) as MidSize , round(sum(case when DonationCategory = 'l' then giveamount else 0 end),2) as Large , round(sum(case when DonationCategory = 'el' then giveamount else 0 end),2) as ExtraLarge , round(sum(giveamount),2) as TotalDonations
    from cte1
    group by organizationid, date(transactiondate)) select organizationid , round(sum(Micro) * 100 / NULLIF(sum(TotalDonations), 0),2) Micro , round(sum(ExtraSmall) * 100 / NULLIF(sum(TotalDonations), 0),2) ExtraSmall , round(sum(Small) * 100 / NULLIF(sum(TotalDonations), 0),2) Small , round(sum(MidSize) * 100 / NULLIF(sum(TotalDonations), 0),2) MidSize , round(sum(Large) * 100 / NULLIF(sum(TotalDonations), 0),2) Large , round(sum(ExtraLarge) * 100 / NULLIF(sum(TotalDonations), 0),2) ExtraLarge , round(sum(TotalDonations) * 100 / NULLIF(sum(TotalDonations), 0),2) TotalDonations
    from cte2
    where organizationid ='${organizationId}' and ${dateFilter}
    group by organizationid`;
}

export function channelShareQuery(criteria: OperationalReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(transactiondate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(transactiondate AS DATE) <= CAST('${endDate}' AS DATE)`;
  return `WITH cte AS ( SELECT SUM(giveamount) AS CampaignDonation, ModifiedCampaignType, Channel
    FROM ( SELECT giveamount, organizationid, transactiondate,Channel, CASE WHEN campaigntype = 'offering' THEN 'donate' ELSE campaigntype END AS ModifiedCampaignType
    FROM public.vwcampaigndata ) t
    WHERE organizationid ='${organizationId}' and ${dateFilter}
    GROUP BY ModifiedCampaignType, Channel ) SELECT ModifiedCampaignType, Channel AS ModifiedCampaignLabelType, ROUND(CampaignDonation * 100 / NULLIF(SUM(CampaignDonation) OVER (), 0), 2) AS PctDonation
    FROM cte ORDER BY ModifiedCampaignType, Channel`;
}

export function donationSummaryQuery(criteria: OperationalReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(transactiondate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(transactiondate AS DATE) <= CAST('${endDate}' AS DATE)`;
  const campaignFilter = criteria.campaignIds.length
    ? ' AND campaignid IN (' +
      criteria.campaignIds.map((id) => "'" + quote(id) + "'").join(',') +
      ')'
    : '';
  return `select *
    from ( select round(sum(giveamount), 2) TotalDonation , count(transactionid) DonationCount , date_part('month',transactiondate) TransactionMonth , date_part('year',transactiondate) TransactionYear , donation_type as donationtype
    from public.vwcampaigndata
    where donation_type = 'recurring' and (scheduletype IS NULL OR scheduletype != 'pledge') and organizationId ='${organizationId}' and ${dateFilter}${campaignFilter}
    group by organizationid, date_part('month',transactiondate) , date_part('year',transactiondate),donation_type
    union all select round(sum(giveamount), 2) TotalDonation , count(transactionid) DonationCount , date_part('month',transactiondate) TransactionMonth , date_part('year',transactiondate) TransactionYear , donation_type as donationtype
    from public.vwcampaigndata
    where donation_type = 'onetime' and (scheduletype IS NULL OR scheduletype != 'pledge') and organizationId ='${organizationId}' and ${dateFilter}${campaignFilter}
    group by organizationid, date_part('month',transactiondate) , date_part('year',transactiondate),donation_type
    union all select round(sum(giveamount), 2) TotalDonation , count(transactionid) DonationCount , date_part('month',transactiondate) TransactionMonth , date_part('year',transactiondate) TransactionYear , scheduletype as donationtype
    from public.vwcampaigndata
    where scheduletype = 'pledge' and organizationId ='${organizationId}' and ${dateFilter}${campaignFilter}
    group by organizationid, date_part('month',transactiondate) , date_part('year',transactiondate),scheduletype ) order by donationtype ,TransactionYear, TransactionMonth`;
}

export function donorSummaryQuery(criteria: OperationalReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(transactiondate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(transactiondate AS DATE) <= CAST('${endDate}' AS DATE)`;
  return `select organizationid , TrueDonorsCount CurrentMonthDonors , (TrueDonorsCount - RetainedDonors) NewDonors , TrueMonth CurrentMonth , TrueYear CurrentYear
    from vwretentionchurn
    where organizationId ='${organizationId}' and ${dateFilter}
    group by organizationid, TrueDonorsCount, RetainedDonors, PctRetention, PctChurn, PrevDonorsCount, TrueMonth, TrueYear`;
}

export function donorRetentionQuery(criteria: OperationalReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(transactiondate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(transactiondate AS DATE) <= CAST('${endDate}' AS DATE)`;
  return `select organizationid , RetainedDonors , PctRetention , PrevDonorsCount PrevMonthDonors , TrueMonth CurrentMonth , TrueYear CurrentYear
    from vwretentionchurn
    where organizationid ='${organizationId}' and ${dateFilter}
    group by organizationid, TrueDonorsCount, RetainedDonors, PctRetention, PctChurn, PrevDonorsCount, TrueMonth, TrueYear order by TrueMonth , TrueYear`;
}

export function segmentRetentionQuery(criteria: OperationalReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(transactiondate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(transactiondate AS DATE) <= CAST('${endDate}' AS DATE)`;
  const previousDateFilter = `transactiondate >= '${startDate}'::DATE - ('${endDate}'::DATE - '${startDate}'::DATE) AND transactiondate <= '${startDate}'::DATE`;
  const earlierDateFilter = `transactiondate >= '${startDate}'::DATE - INTERVAL '2 years' AND transactiondate <= '${startDate}'::DATE - INTERVAL '1 year'`;
  return `WITH cte1 AS ( select organizationid, DonationCategory, giveremail, giveamount, transactiondate
    from ( select organizationid, giveremail, giveamount, transactiondate ,case when giveamount<= 20 then 'm' when giveamount > 20 and giveamount <= 100 then 'es' when giveamount > 100 and giveamount <= 250 then 's' when giveamount > 250 and giveamount <= 500 then 'ms' when giveamount > 500 and giveamount <= 1000 then 'l' when giveamount > 1000 then 'el' end as DonationCategory
    from transactionreport ) AS subquery
    where organizationid ='${organizationId}' and ${dateFilter} and giveremail in ( select distinct giveremail
    from transactionreport
    where organizationid ='${organizationId}' and ${previousDateFilter} ) ), cte2 as ( select COALESCE(a.organizationid, b.organizationid) AS organizationid, COALESCE(a.DonationCategory, b.DonationCategory) AS DonationCategory, count(DISTINCT a.giveremail) AS PresentRetainedDonors, b.MidDonors, CASE WHEN b.MidDonors = 0 OR b.MidDonors IS NULL THEN 0 ELSE (count(DISTINCT a.giveremail) * 100.0 / b.MidDonors) END AS CurrentPctRetention
    FROM cte1 a FULL JOIN ( select organizationid, DonationCategory , count(distinct giveremail) as MidDonors
    from ( select organizationid, giveremail, giveamount, transactiondate ,case when giveamount <= 20 then 'm' when giveamount > 20 and giveamount <= 100 then 'es' when giveamount > 100 and giveamount <= 250 then 's' when giveamount > 250 and giveamount <= 500 then 'ms' when giveamount > 500 and giveamount <= 1000 then 'l' when giveamount > 1000 then 'el' end as DonationCategory
    from transactionreport
    where organizationid ='${organizationId}' and ${previousDateFilter} ) AS mid_term
    group by organizationid, DonationCategory ) b on a.organizationid = b.organizationid and a.DonationCategory = b.DonationCategory
    group by a.organizationid, a.DonationCategory, b.organizationid, b.DonationCategory, b.MidDonors ), cte3 as ( select COALESCE(m.organizationid, j.organizationid) AS organizationid, COALESCE(m.DonationCategory, j.DonationCategory) AS DonationCategory, m.CurrentPctRetention, j.MidPctRetention, case WHEN j.MidPctRetention = 0 THEN 0 ELSE (m.CurrentPctRetention - j.MidPctRetention) * 100.0 / j.MidPctRetention END AS CHANGE
    from cte2 m full join ( select COALESCE(x.organizationid, COALESCE(c.organizationid, y.organizationid)) AS organizationid, COALESCE(x.DonationCategory, COALESCE(c.DonationCategory, y.DonationCategory)) AS DonationCategory, case WHEN y.LastDonors = 0 OR y.LastDonors IS NULL THEN 0 ELSE (c.MidRetained * 100.0 / y.LastDonors) END AS MidPctRetention, COALESCE(c.MidRetained, 0) AS MidRetained, y.LastDonors
    from ( select organizationid, giveremail, giveamount, transactiondate, case when giveamount <= 20 then 'm' when giveamount > 20 and giveamount <= 100 then 'es' when giveamount > 100 and giveamount <= 250 then 's' when giveamount > 250 and giveamount <= 500 then 'ms' when giveamount > 500 and giveamount <= 1000 then 'l' when giveamount > 1000 then 'el' end as DonationCategory
    from transactionreport
    where organizationid ='${organizationId}' and ${previousDateFilter} ) x full join ( select organizationid,DonationCategory ,count(distinct giveremail) as MidRetained
    from ( select organizationid,giveremail,giveamount,transactiondate ,case when giveamount <= 20 then 'm' when giveamount > 20 and giveamount <= 100 then 'es' when giveamount > 100 and giveamount <= 250 then 's' when giveamount > 250 and giveamount <= 500 then 'ms' when giveamount > 500 and giveamount <= 1000 then 'l' when giveamount > 1000 then 'el' end as DonationCategory
    from transactionreport ) AS mid_retained
    where organizationid ='${organizationId}' and ${dateFilter} and giveremail in ( select distinct giveremail
    from transactionreport
    where organizationid ='${organizationId}' and ${earlierDateFilter} )
    group by organizationid,DonationCategory ) c on x.organizationid = c.organizationid and x.DonationCategory = c.DonationCategory full join ( select organizationid,DonationCategory ,count(distinct giveremail) as LastDonors
    from ( select organizationid,giveremail,giveamount,transactiondate ,case when giveamount <= 20 then 'm' when giveamount > 20 and giveamount <= 100 then 'es' when giveamount > 100 and giveamount <= 250 then 's' when giveamount > 250 and giveamount <= 500 then 'ms' when giveamount > 500 and giveamount <= 1000 then 'l' when giveamount > 1000 then 'el' end as DonationCategory
    from transactionreport ) AS last_donors
    where organizationid ='${organizationId}' and ${earlierDateFilter}
    group by organizationid, DonationCategory ) y on x.organizationid = y.organizationid and x.DonationCategory = y.DonationCategory ) j ON m.organizationid = j.organizationid AND m.DonationCategory = j.DonationCategory ) SELECT *
    FROM cte3;`;
}

export function donationForecastQuery(criteria: OperationalReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(transaction_month AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(transaction_month AS DATE) <= CAST('${endDate}' AS DATE)`;
  const campaignFilter = criteria.campaignIds.length
    ? ' AND campaignid IN (' +
      criteria.campaignIds.map((id) => "'" + quote(id) + "'").join(',') +
      ')'
    : '';
  return `select transactiontype, donation_type as donationtype, date_part('month', transaction_month) transactionmonth, date_part('year', transaction_month) transactionyear , round(amount, 2) TotalDonation
    from vwcampaignsummary_forecast
    where ( donation_type = 'recurring' or donation_type = 'pledge') and transactiontype = 'forecast' and accountid ='${organizationId}' and ${dateFilter}${campaignFilter}`;
}

export function donorFeesQuery(criteria: OperationalReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(transactiondate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(transactiondate AS DATE) <= CAST('${endDate}' AS DATE)`;
  return `select sum(payercoveramount) as FeePaidByDonor
    from transactionreport
    where organizationid ='${organizationId}' and ${dateFilter} and ispayercoveringfee is true`;
}

export function organizationFeesQuery(criteria: OperationalReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(transactiondate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(transactiondate AS DATE) <= CAST('${endDate}' AS DATE)`;
  return `select sum(processingfee) as FeePaidByOrg
    from transactionreport
    where organizationid ='${organizationId}' and ${dateFilter} and ispayercoveringfee is false`;
}

export function feeParticipationQuery(criteria: OperationalReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(transactiondate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(transactiondate AS DATE) <= CAST('${endDate}' AS DATE)`;
  return `SELECT COALESCE(ROUND(100.0 * COUNT(DISTINCT transactionid) FILTER (WHERE ispayercoveringfee IS TRUE) / NULLIF(COUNT(DISTINCT transactionid), 0), 2), 0.00) AS CoveringDonorsTransPct ,COUNT(DISTINCT transactionid) FILTER (WHERE ispayercoveringfee IS TRUE) AS CountDonorCoverTrans ,COUNT(DISTINCT transactionid) FILTER (WHERE ispayercoveringfee IS FALSE) AS CountDonorNotCoverTrans ,COUNT(DISTINCT transactionid) AS TotalTransactions ,COALESCE(round(100.0 * count(distinct transactionid) filter (where ispayercoveringfee is false)/ nullif(count(distinct transactionid), 0), 2), 0.0) as CoveringOrgTransPct , round((sum(case when processingfee >0.3 then processingfee - 0.3 end ) - sum(case when processingfee >0.3 then processingfee - 0.3 end ) filter(where ispayercoveringfee is true) )*100.0 / sum(case when processingfee <> 0.0 and processingfee >=0.3 then giveamount end),2) as actualpctpaidbyorg
    from transactionreport
    where organizationid ='${organizationId}' AND ${dateFilter} AND ispayercoveringfee IS NOT NULL;`;
}

export function feeTrendQuery(criteria: OperationalReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(transactiondate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(transactiondate AS DATE) <= CAST('${endDate}' AS DATE)`;
  return `SELECT SUM(CASE WHEN ispayercoveringfee = false THEN processingfee ELSE 0 END ) AS FeePaidByOrg , SUM(CASE WHEN ispayercoveringfee = true THEN payercoveramount ELSE 0 END ) AS FeePaidByDonor , Coalesce(count(distinct transactionid), 0) AS NoOfTransInMonth , Coalesce(count(distinct transactionid) filter (where ispayercoveringfee is true), 0) AS NoDonorCoveringTrans , Coalesce(count(distinct transactionid) filter (where ispayercoveringfee is false), 0) AS NoOrgCoveringTrans , Coalesce(round(100.0 * count(distinct transactionid) filter (where ispayercoveringfee is true) / nullif(count(distinct transactionid), 0), 2), 0.00) as CoveringTransPct , 100.00 - Coalesce(round(100.0 * count(distinct transactionid) filter (where ispayercoveringfee is true)/ nullif(count(distinct transactionid), 0),2),0.00) as OrgPaidFeePct , EXTRACT(MONTH
    FROM transactiondate) AS transmonth , EXTRACT(YEAR
    FROM transactiondate) AS transyear
    from transactionreport
    where organizationId ='${organizationId}' and ${dateFilter} and ispayercoveringfee is not null
    group by transyear,transmonth`;
}

export function promoSummaryQuery(criteria: OperationalReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(transactiondate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(transactiondate AS DATE) <= CAST('${endDate}' AS DATE)`;
  const channelFilter = criteria.channels.length
    ? ' AND channel IN (' +
      criteria.channels.map((channel) => "'" + quote(channel) + "'").join(',') +
      ')'
    : '';
  return `SELECT count(1) filter (where (coalesce(trim(promocode),'') <>'' ) OR (coalesce(trim(promocodeid),'') <>'' )) as promotransactions ,coalesce(sum(giveamount) filter (where coalesce(trim(promocode),'') <>''),0.0) as promodiscount ,round( (case when sum(giveamount) is not null then (sum(giveamount) filter (where coalesce(trim(promocode),'') <>''))*100.0/ NULLIF(sum(giveamount), 0) else 0.0 end),2) as pctpromorevenue ,case when(count(1) filter(Where coalesce(trim(appliedpromocode),'') <> '' AND jsonb_typeof(appliedpromocode::jsonb) = 'array' AND jsonb_array_length(appliedpromocode::jsonb) > 0 ) ) != 0 then round((count(1) filter(Where coalesce(trim(appliedpromocode),'') <> '' AND jsonb_typeof(appliedpromocode::jsonb) = 'array' AND jsonb_array_length(appliedpromocode::jsonb) > 0 AND jsonb_typeof((appliedpromocode:: jsonb)-> 0 -> 'discount_category_items') = 'array' AND jsonb_array_length((appliedpromocode:: jsonb)-> 0 -> 'discount_category_items') > 0 ))* 100.0 / (count(1) filter(Where coalesce(trim(appliedpromocode),'') <> '' AND jsonb_typeof(appliedpromocode::jsonb) = 'array' AND jsonb_array_length(appliedpromocode::jsonb) > 0)),2) else 0.0 end as promoredeempct
    FROM transactionreport
    where organizationid ='${organizationId}'${channelFilter} and ${dateFilter}`;
}

export function promoRevenueQuery(criteria: OperationalReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(transactiondate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(transactiondate AS DATE) <= CAST('${endDate}' AS DATE)`;
  const channelFilter = criteria.channels.length
    ? ' AND channel IN (' +
      criteria.channels.map((channel) => "'" + quote(channel) + "'").join(',') +
      ')'
    : '';
  return `select distinct promocode,coalesce(trim(promocodeid),'') , coalesce(sum(giveamount) filter (where coalesce(trim(promocode),'') <>''),0.0) as promoamount
    FROM transactionreport
    where coalesce(trim(promocode),'') <>'' and organizationid ='${organizationId}'${channelFilter} and ${dateFilter}
    group by promocode,coalesce(trim(promocodeid),'') order by coalesce(sum(giveamount) filter (where coalesce(trim(promocode),'') <>''),0.0) desc limit 10`;
}

export function promoTrendQuery(criteria: OperationalReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(transactiondate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(transactiondate AS DATE) <= CAST('${endDate}' AS DATE)`;
  const channelFilter = criteria.channels.length
    ? ' AND channel IN (' +
      criteria.channels.map((channel) => "'" + quote(channel) + "'").join(',') +
      ')'
    : '';
  return `SELECT Channel ,EXTRACT(MONTH
    FROM transactiondate) AS month ,EXTRACT(YEAR
    FROM transactiondate) AS year ,count(1) filter (where (coalesce(trim(promocode),'') <>'' ) OR (coalesce(trim(promocodeid),'') <>'' )) as promotransactions ,coalesce(sum(giveamount) filter (where coalesce(trim(promocode),'') <>''),0.0) as promorevenue ,coalesce(round( (case when sum(giveamount) is not null then (sum(giveamount) filter (where coalesce(trim(promocode),'') <>''))*100.0/ NULLIF(sum(giveamount), 0) else 0.0 end),2),0.0) as pctpromorevenue ,case when(count(1) filter(Where coalesce(trim(appliedpromocode),'') <> '' AND jsonb_typeof(appliedpromocode::jsonb) = 'array' AND jsonb_array_length(appliedpromocode::jsonb) > 0)) != 0 then round((count(1) filter(Where coalesce(trim(appliedpromocode),'') <> '' AND jsonb_typeof(appliedpromocode::jsonb) = 'array' AND jsonb_array_length(appliedpromocode::jsonb) > 0 AND jsonb_typeof((appliedpromocode::jsonb)->0->'discount_category_items') = 'array' AND jsonb_array_length((appliedpromocode::jsonb)->0->'discount_category_items') > 0))*100.0/ (count(1) filter(Where coalesce(trim(appliedpromocode),'') <> '' AND jsonb_typeof(appliedpromocode::jsonb) = 'array' AND jsonb_array_length(appliedpromocode::jsonb) > 0)),2) else 0.0 end as promoredeempct
    FROM transactionreport
    where organizationid ='${organizationId}'${channelFilter} and ${dateFilter}
    group by 1,2,3 order by 3,2`;
}
