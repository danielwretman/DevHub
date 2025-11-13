public with sharing class OpportunityTriggerHelper {
    public OpportunityTriggerHelper() {

    }
    public static void updateOpportunityOnClose(List<Opportunity> updatedOpportunitiess){
        if(updatedOpportunitiess.isEmpty()) return;
        Boolean doUpdate = false;
        for(Opportunity opp : updatedOpportunitiess){

            if(opp.DeliveryInstallationStatus__c == null || opp.DeliveryInstallationStatus__c == ''){
            
            opp.DeliveryInstallationStatus__c = 'Yet to begin';
            doUpdate = true;
            }
        }
        if(doUpdate){
        update updatedOpportunitiess;
        }
        
    }
}