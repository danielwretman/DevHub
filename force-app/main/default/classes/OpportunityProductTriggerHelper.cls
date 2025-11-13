public with sharing class OpportunityProductTriggerHelper {
    public OpportunityProductTriggerHelper() {

    }

    public static void updateOpportunityOnProductAmmount(List<OpportunityLineItem> updatedProducts){
        //get opportunity ids
        Set<Id> opportunityIds = new Set<Id>();
        for(OpportunityLineItem p : updatedProducts){
            opportunityIds.add(p.OpportunityId);
        }

        Map<id, Decimal>    oppTotals = new Map<id, Decimal>();
        for(AggregateResult ar : [SELECT OpportunityId, SUM(UnitPrice * Quantity) total FROM OpportunityLineItem WHERE OpportunityId IN :opportunityIds GROUP BY OpportunityId]){
            oppTotals.put((Id)ar.get('OpportunityId'), (Decimal)ar.get('total'));
        }
        List<Opportunity> oppsToUpdate = [SELECT Id, TotalPrice FROM Opportunity WHERE Id IN :opportunityIds];
        
        for(Opportunity o : oppsToUpdate){
            o.TotalPrice = oppTotals.get(o.Id);
        
        }
        update oppsToUpdate;

    }
}