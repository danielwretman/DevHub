public with sharing class PortalFeedController {
    @AuraEnabled(cacheable=true)
    public static List<FeedItem> getTextFeedPosts(Id parentId) {
        if (parentId == null) return new List<FeedItem>();
        // Only return text posts (Type = 'TextPost') and visible to portal users
        // Order by created date desc
        return [
            SELECT Id, ParentId, Body, CreatedDate, CreatedById, CreatedBy.Name
            FROM FeedItem
            WHERE ParentId = :parentId AND Type = 'TextPost'
            ORDER BY CreatedDate DESC
            LIMIT 200
        ];
    }

    @AuraEnabled
    public static FeedItem createTextFeedPost(Id parentId, String body) {
        if (parentId == null) {
            throw new AuraHandledException('ParentId is required');
        }
        if (String.isBlank(body)) {
            throw new AuraHandledException('Post body is required');
        }

        // Basic sanitization - limit length
        String safeBody = body.trim();
        if (safeBody.length() > 10000) safeBody = safeBody.substring(0, 10000);

        FeedItem fi = new FeedItem(ParentId = parentId, Body = safeBody, Type = 'TextPost');
        insert fi;
        return [SELECT Id, ParentId, Body, CreatedDate, CreatedById, CreatedBy.Name FROM FeedItem WHERE Id = :fi.Id];
    }
}
