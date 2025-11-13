trigger OpportunityProductTrigger on product2 (after insert, after update) {

    OpportunityTriggerHelper.updateOpportunityTotalPrice(trigger.new, trigger.oldMap);
}