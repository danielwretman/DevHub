public with sharing class AuraContactController {
  @AuraEnabled(cacheable=true)
  public static List<Contact>getContacts(){
    return [SELECT Id, Name, Email FROM Contact LIMIT 10];
  }
}