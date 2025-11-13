public with sharing class ContactTriggerHelper {
    public ContactTriggerHelper() {

    }

    public static void validateContactOnCreate(List<Contact> newContacts){
        if(newContacts.isEmpty()) return;
        for(Contact c : newContacts){
            if(String.isBlank(c.FirstName) || String.isBlank(c.LastName)){
                c.addError('You have to add both a first name and a last name in order to save this contact');
            }
            if(String.isBlank(c.Phone) || String.isBlank(c.MobilePhone)){
                c.addError('You have to add a phone number in order to save this contact');
            }
            if(String.isBlank(c.Email)){
                c.addError('You have to add an email address in order to save this contact');
            }    
        }
    }
}