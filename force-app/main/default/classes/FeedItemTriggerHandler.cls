public with sharing class FeedItemTriggerHandler {
    public FeedItemTriggerHandler() {

    }

    public void updateCaseOnFeedItem(List<FeedItem> newFeedItems, Map<Id, FeedItem> oldFeedItems){
       // List<FeedItem> feedItems = new List<FeedItem>();
        Set<Id> caseIds = new Set<Id>();
        for(FeedItem f : newFeedItems){
            if(f.ParentId != null && f.ParentId.getSobjectType() == Case.SObjectType && f.Type == 'TextPost'){
                caseIds.add(f.ParentId);
            }
        }
        if(caseIds.isEmpty()) return;

        List<Case> casesToUpdate = [SELECT Id, Status FROM Case WHERE Id IN :caseIds AND Status = 'New'];
        for(Case c : casesToUpdate){
            c.Status = 'In Progress';
        //    casesToUpdate.add(c);
        }
        update casesToUpdate;
    }    
}