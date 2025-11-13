public with sharing class CaseFindAccAndContact {
    @AuraEnabled(cacheable=true)
    public static List<Account> findAccount(String searchKey){
        return [SELECT Id, Name FROM Account WHERE Name LIKE :('%' + searchKey + '%') LIMIT 10];
    }
    @AuraEnabled(cacheable=true)
    public static List<Contact> findContact(String searchKey){
        return [SELECT Id, Name FROM Contact WHERE Name LIKE :('%' + searchKey + '%') LIMIT 10];
    }
}