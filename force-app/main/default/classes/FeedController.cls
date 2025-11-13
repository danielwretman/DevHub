public with sharing class FeedController {
    @AuraEnabled(cacheable=true)
    public static List<FeedItem> getTextFeedItems(Id parentId){
        if(parentId == null) return new List<Feeditem>();
        return [select Id, Body, CreatedDate, CreatedBy.Name FROM FeedItem WHERE ParentId = :parentId AND Type = 'TextPost' ORDER BY CreatedDate DESC LIMIT 50];
    }

   @AuraEnabled
    public static FeedItem postTextFeedItem(Id parentId, String body){
        if(parentId == null){
            throw new AuraHandledException('ParentId is required');
        }
        if(String.isBlank(body)){
            throw new AuraHandledException('Body is required');
        }

        String safeBody = body.trim();
        if(safeBody.length() > 10000) safeBody = safeBody.substring(0, 10000);

        FeedItem fi = new FeedItem(ParentId = parentId, Body = safeBody, Type = 'TextPost');
        insert fi;
        return fi;
        //return [SELECT Id, ParentId, Body, CreatedDate, CreatedById, CreatedBy.Name FROM FeedItem WHERE Id = :fi.Id];
    }
}