public with sharing class CaseTriggerHandler {
    
    public static void notifyManagerOnHighPriority(List<Case> newCases, Map<Id, Case> oldCases){

        
        EmailTemplate template = [SELECT Id, Subject, HtmlValue FROM EmailTemplate WHERE Name = 'Notify Support Managers' LIMIT 1];
        
        UserRole role = [SELECT Id, Name FROM UserRole WHERE DeveloperName = 'SVPCustomerServiceSupport' LIMIT 1];
        List<User> supportManagers = [SELECT Id, Email FROM User WHERE UserRoleId = :role.Id];
        if(supportManagers.isEmpty()){
            return;
        }
        List<Messaging.SingleEmailMessage> emails = new List<Messaging.SingleEmailMessage>();

        for(Case c : newCases){
            if(c.Priority == 'High' && c.OwnerId != null && c.OwnerId.getSobjectType() == User.SObjectType){
                for(User manager : supportManagers){
                    Messaging.SingleEmailMessage email = new Messaging.SingleEmailMessage();

                    //email.setWhatId(c.Id);
                    email.setSaveAsActivity(false);
                    email.setTargetObjectId(manager.Id);
                    email.setTemplateId(template.Id);
                    emails.add(email);
                    }
                }

            }
            if(!emails.isEmpty()){
                Messaging.sendEmail(emails);
            }       
        }

        public static void caseIsClosedTasks( List<Case> closedCases){

            for(Case c : closedCases){
                if(c.Status == 'Closed'){
                    if(c.Reason == null || c.Reason == ''){
                        c.Reason = 'Other';
                        if (c.Comments == null) c.Comments = '';
                        c.Comments += 'Case was closed without a reason, automatically set to Other';
                    }
                    if(c.Type == null || c.Type == '' ){
                    c.Type = 'Other';
                    if (c.Comments == null) c.Comments = '';
                    c.Comments += 'Case was closed without a type, automatically set to Other ';
                }
                }
                
            }
        }
}