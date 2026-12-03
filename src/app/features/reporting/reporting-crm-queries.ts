import { dateString as sqlDate } from '../../shared/forms/calendar-date';
// SQL ported from Web origin/develop NewuiReportsComponent. Keep per-metric scopes distinct.
export interface CrmReportCriteria {
  organizationId: string;
  startDate: Date;
  endDate: Date;
  campaignIds: readonly string[];
}

function quote(value: string): string {
  return value.replaceAll("'", "''");
}

export function emailOpenSummaryQuery(criteria: CrmReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  return `select organizationid, organizationname, sum(SentMails) sentmails , sum(ReadMails) readmails , (sum(ReadMails) * 100.0 / NULLIF(sum(SentMails), 0)) as readmailsrate
    from ( select organizationid, organizationname, SentMails , ReadMails , deliverydatetime
    from vwcrmemailstatus )
    where organizationid ='${organizationId}' and deliverydatetime >= CAST('${startDate}' AS DATE) and deliverydatetime <= CAST('${endDate}' AS DATE)
    group by organizationid,organizationname`;
}

export function emailFundRaisedQuery(criteria: CrmReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(deliverydate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(deliverydate AS DATE) <= CAST('${endDate}' AS DATE)`;
  const campaignFilter = criteria.campaignIds.length
    ? " AND act->>'campaign_id' IN (" +
      criteria.campaignIds.map((id) => "'" + quote(id) + "'").join(',') +
      ')'
    : '';
  return `select SUM(CAST(act->>'action_amount' AS decimal(10,2))) AS totalfundraised
    FROM public.crmemaildelivery, json_array_elements(actionstracking::json) AS act
    where organizationid ='${organizationId}' and ${dateFilter} and hasactionsection = True and hastrackableaction = True and json_typeof(actionstracking::json) = 'array' ${campaignFilter}`;
}

export function averageEmailDonationQuery(criteria: CrmReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(deliverydate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(deliverydate AS DATE) <= CAST('${endDate}' AS DATE)`;
  const campaignFilter = criteria.campaignIds.length
    ? ' AND campaignid IN (' +
      criteria.campaignIds.map((id) => "'" + quote(id) + "'").join(',') +
      ')'
    : '';
  return `with cte_emaildonation as ( select Organizationid ,deliverydate as deliverydate ,sum(cast(actionamount as decimal(10,2))) as donation ,campaignid
    from ( select Organizationid ,date(deliverydate) as deliverydate, act->>'action_amount' as actionamount, act->>'campaign_id' as campaignid
    from crmemaildelivery , json_array_elements(actionstracking::json) AS act
    where hasactionsection = True and hastrackableaction = True and deliverystatus = 'delivery' and json_typeof(actionstracking::json) = 'array' )
    Group By organizationid,deliverydate,campaignid ), cte_convertedemails as ( select organizationid,deliverydate,count(distinct emaildeliveryid) As NoOfMailsConverted,CampaignId
    from ( select organizationid,emaildeliveryid,deliverydate,cast(action_amount as decimal(10,2)) action_amount ,campaign_id as CampaignId
    from ( select Organizationid,emaildeliveryid ,deliverystatus,date(deliverydate) as deliverydate ,act->>'action_amount' as action_amount, act->>'campaign_id' as campaign_id
    from crmemaildelivery , json_array_elements(actionstracking::json) AS act
    where hasactionsection = True and hastrackableaction = True and deliverystatus = 'delivery' and (CASE WHEN json_typeof(actionstracking::json) = 'array' THEN CASE WHEN json_array_length(actionstracking::json)>0 THEN True ELSE False END ELSE False END )))
    where action_amount > 0
    group by Organizationid,deliverydate,CampaignId ), cte_accumulate as ( select e.organizationid ,donation ,case when noofmailsconverted is null then 0.00 else cast(noofmailsconverted as decimal(10,2)) end noofemails,e.deliverydate,e.campaignid
    from cte_emaildonation e
    left join cte_convertedemails c on e.organizationid = c.organizationid and e.deliverydate = c.deliverydate and e.campaignid = c.campaignid ) select case when (sum(noofemails) = 0.00 or sum(noofemails) is null) then 0.00 else round(sum(donation)/sum(noofemails),2) end avgdonation
    from cte_accumulate
    where organizationid ='${organizationId}'${campaignFilter} and ${dateFilter}`;
}

export function emailClickSummaryQuery(criteria: CrmReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(deliverydate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(deliverydate AS DATE) <= CAST('${endDate}' AS DATE)`;
  return `with cte_ctr as ( select l.organizationid ,count(distinct l.emaildeliveryid) NoOfMailsWithLink, cl.NoOfMailsClicked NoOfMailsClicked,l.deliverystatus, l.deliverydate
    from crmemaildelivery l
    left join ( select organizationid ,count(distinct emaildeliveryid) NoOfMailsClicked ,deliverystatus ,deliverydate
    from crmemaildelivery
    where hasactionsection = True and deliverystatus = 'delivery' and (CASE WHEN json_typeof(actionstracking::json) = 'array' THEN CASE WHEN json_array_length(actionstracking::json)>0 THEN True ELSE False END ELSE False END )
    group by organizationid,deliverystatus,deliverydate ) cl on l.organizationid = cl.organizationid and l.deliverydate = cl.deliverydate
    where hasactionsection = True and l.deliverystatus = 'delivery'
    group by l.organizationid,l.deliverystatus,l.deliverydate,cl.NoOfMailsClicked ) select organizationid ,sum(NoOfMailsWithLink) TotalLinkedMails ,sum(NoOfMailsClicked) TotalClickedMails, round(sum(NoOfMailsClicked)*100/ NULLIF(sum(NoOfMailsWithLink), 0),2) PCT_CTR
    from cte_ctr
    where organizationid ='${organizationId}' and ${dateFilter}
    group by organizationid`;
}

export function emailConversionSummaryQuery(criteria: CrmReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(deliverydate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(deliverydate AS DATE) <= CAST('${endDate}' AS DATE)`;
  const campaignFilter = criteria.campaignIds.length
    ? ' AND CampaignId IN (' +
      criteria.campaignIds.map((id) => "'" + quote(id) + "'").join(',') +
      ')'
    : '';
  return `with cte_Clicked as ( select organizationid, count(distinct emaildeliveryid) As NoOfMailsClicked, deliverydate,campaign_id as CampaignId
    from ( select organizationid,emaildeliveryid,deliverystatus,deliverydate ,act->>'action_name' as action_name ,act->>'action_page' as action_page ,act->>'action_amount' as action_amount ,act->>'campaign_id' as campaign_id
    from crmemaildelivery , json_array_elements(actionstracking::json) AS act
    where hasactionsection = True and hastrackableaction = True and deliverystatus = 'delivery' and (CASE WHEN json_typeof(actionstracking::json) = 'array' THEN CASE WHEN json_array_length(actionstracking::json)>0 THEN True ELSE False END ELSE False END ) )
    group by organizationid,deliverydate,campaign_id ), cte_converted as ( select organizationid,deliverydate,count(distinct emaildeliveryid) As NoOfMailsConverted,CampaignId
    from ( select organizationid,emaildeliveryid ,deliverydate,cast(action_amount as decimal) action_amount,campaign_id as CampaignId
    from ( select Organizationid,emaildeliveryid ,deliverystatus ,deliverydate ,act->>'action_name' as action_name ,act->>'action_page' as action_page ,act->>'action_amount' as action_amount ,act->>'campaign_id' as campaign_id
    from crmemaildelivery , json_array_elements(actionstracking::json) AS act
    where hasactionsection = True and hastrackableaction = True and deliverystatus = 'delivery' and (CASE WHEN json_typeof(actionstracking::json) = 'array' THEN CASE WHEN json_array_length(actionstracking::json)>0 THEN True ELSE False END ELSE False END ) ) )
    where action_amount > 0
    group by Organizationid,deliverydate,CampaignId ), cte_accumulate as ( select cl.organizationid ,case when NoOfMailsClicked is null then 0.0 else NoOfMailsClicked end AS NoOfMailsClicked ,case when NoOfMailsConverted is null then 0.0 else NoOfMailsConverted end AS NoOfMailsConverted ,cl.deliverydate ,cl.CampaignId
    from cte_clicked cl
    left join cte_converted co on cl.organizationid = co.organizationid and cl.deliverydate = co.deliverydate and cl.CampaignId = co.CampaignId ) select sum(NoOfMailsClicked) TotalClickedMails ,sum(NoOfMailsConverted) TotalConvertedMails ,round(sum(NoOfMailsConverted)*100/ NULLIF(sum(NoOfMailsClicked), 0),2) ConversionRate
    from cte_accumulate
    where organizationid ='${organizationId}' and ${dateFilter}${campaignFilter}`;
}

export function emailClickTrendQuery(criteria: CrmReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(deliverydate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(deliverydate AS DATE) <= CAST('${endDate}' AS DATE)`;
  return `with cte_ctr as ( select l.organizationid ,count(distinct l.emaildeliveryid) NoOfMailsWithLink, cl.NoOfMailsClicked NoOfMailsClicked,l.deliverystatus, l.deliverydate
    from crmemaildelivery l
    left join ( select organizationid ,count(distinct emaildeliveryid) NoOfMailsClicked ,deliverystatus ,deliverydate
    from crmemaildelivery
    where hasactionsection = True and deliverystatus = 'delivery' and (CASE WHEN json_typeof(actionstracking::json) = 'array' THEN CASE WHEN json_array_length(actionstracking::json)>0 THEN True ELSE False END ELSE False END )
    group by organizationid,deliverystatus,deliverydate ) cl on l.organizationid = cl.organizationid and l.deliverydate = cl.deliverydate
    where hasactionsection = True and l.deliverystatus = 'delivery'
    group by l.organizationid,l.deliverystatus,l.deliverydate,cl.NoOfMailsClicked ) select organizationid ,NoOfMailsWithLink ,NoOfMailsClicked ,round(NoOfMailsClicked*100/ NULLIF(NoOfMailsWithLink, 0),2) PCT_CTR, deliverydate
    from cte_ctr
    where organizationid ='${organizationId}' and ${dateFilter}`;
}

export function emailConversionTrendQuery(criteria: CrmReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(deliverydate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(deliverydate AS DATE) <= CAST('${endDate}' AS DATE)`;
  return `with cte_Clicked as ( select organizationid, count(distinct emaildeliveryid) As NoOfMailsClicked, deliverydate,campaign_id as CampaignId
    from ( select organizationid,emaildeliveryid,deliverystatus,deliverydate ,act->>'action_name' as action_name ,act->>'action_page' as action_page ,act->>'action_amount' as action_amount ,act->>'campaign_id' as campaign_id
    from crmemaildelivery , json_array_elements(actionstracking::json) AS act
    where hasactionsection = True and hastrackableaction = True and deliverystatus = 'delivery' and (CASE WHEN json_typeof(actionstracking::json) = 'array' THEN CASE WHEN json_array_length(actionstracking::json)>0 THEN True ELSE False END ELSE False END ) )
    group by organizationid,deliverydate,campaign_id ), cte_converted as ( select organizationid,deliverydate,count(distinct emaildeliveryid) As NoOfMailsConverted,CampaignId
    from ( select organizationid,emaildeliveryid ,deliverydate,cast(action_amount as decimal) action_amount,campaign_id as CampaignId
    from ( select Organizationid,emaildeliveryid ,deliverystatus ,deliverydate ,act->>'action_name' as action_name ,act->>'action_page' as action_page ,act->>'action_amount' as action_amount ,act->>'campaign_id' as campaign_id
    from crmemaildelivery , json_array_elements(actionstracking::json) AS act
    where hasactionsection = True and hastrackableaction = True and deliverystatus = 'delivery' and (CASE WHEN json_typeof(actionstracking::json) = 'array' THEN CASE WHEN json_array_length(actionstracking::json)>0 THEN True ELSE False END ELSE False END ) ) )
    where action_amount > 0
    group by Organizationid,deliverydate,CampaignId ), cte_accumulate as ( select cl.organizationid ,case when NoOfMailsClicked is null then 0.0 else NoOfMailsClicked end AS NoOfMailsClicked ,case when NoOfMailsConverted is null then 0.0 else NoOfMailsConverted end AS NoOfMailsConverted ,cl.deliverydate ,cl.CampaignId
    from cte_clicked cl
    left join cte_converted co on cl.organizationid = co.organizationid and cl.deliverydate = co.deliverydate and cl.CampaignId = co.CampaignId ) select Organizationid, sum(NoOfMailsClicked) TotalClickedMails ,sum(NoOfMailsConverted) TotalConvertedMails ,round(sum(NoOfMailsConverted)*100/ NULLIF(sum(NoOfMailsClicked), 0),2) ConversionRate ,deliverydate ,campaignid
    from cte_accumulate
    where organizationid ='${organizationId}' and ${dateFilter}
    group by deliverydate,campaignid,organizationid`;
}

export function emailActionFundQuery(criteria: CrmReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  const dateFilter = `CAST(deliverydate AS DATE) >= CAST('${startDate}' AS DATE) AND CAST(deliverydate AS DATE) <= CAST('${endDate}' AS DATE)`;
  return `select case when TRIM(act->>'action_name') = '' THEN 'Donation' ELSE act->>'action_name' END as actionname, SUM(CAST(act->>'action_amount' AS decimal(10,2))) AS totalfundraised
    FROM public.crmemaildelivery, json_array_elements(actionstracking::json) AS act
    where organizationid ='${organizationId}' and ${dateFilter} and CAST(act->>'action_amount' AS decimal(10,2)) > 0 and hasactionsection = True and hastrackableaction = True and json_typeof(actionstracking::json) = 'array'
    group by case when TRIM(act->>'action_name') = '' THEN 'Donation' ELSE act->>'action_name' END`;
}

export function emailOpenTrendQuery(criteria: CrmReportCriteria): string {
  const organizationId = quote(criteria.organizationId);
  const startDate = sqlDate(criteria.startDate);
  const endDate = sqlDate(criteria.endDate);
  return `select deliverydatetime , sum(SentMails) sentmails , sum(ReadMails) readmails , (sum(ReadMails) * 100.0 / NULLIF(sum(SentMails), 0)) as readmailsrate
    from ( select organizationid, organizationname, SentMails , ReadMails , deliverydatetime
    from vwcrmemailstatus )
    where organizationid ='${organizationId}' and deliverydatetime >= CAST('${startDate}' AS DATE) and deliverydatetime <= CAST('${endDate}' AS DATE)
    group by deliverydatetime`;
}
