public with sharing class CaseStudyController {
    /**
     * getRelatedCases
     * Returns recent cases for a given AccountId. Marked cacheable for better client-side caching.
     * Certification note: use @AuraEnabled(cacheable=true) for read-only methods to let the framework cache results.
     */
    @AuraEnabled(cacheable=true)
    public static List<Case> getRelatedCases(Id accountId) {
        if (accountId == null) return new List<Case>();
        return [
            SELECT Id, CaseNumber, Subject, Status, CreatedDate
            FROM Case
            WHERE AccountId = :accountId
            ORDER BY CreatedDate DESC
            LIMIT 10
        ];
    }

    /**
     * updateCaseStatus
     * Simple server-side update to illustrate DML from Aura. Use with caution: follow FLS and sharing.
     */
    @AuraEnabled
    public static Case updateCaseStatus(Id caseId, String status) {
        if (caseId == null) throw new AuraHandledException('caseId is required');
        if (String.isBlank(status)) throw new AuraHandledException('status is required');
        Case c = new Case(Id = caseId, Status = status);
        try {
            update c;
        } catch (DmlException e) {
            throw new AuraHandledException('Failed to update Case: ' + e.getMessage());
        }
        return [SELECT Id, Status FROM Case WHERE Id = :caseId];
    }
}
