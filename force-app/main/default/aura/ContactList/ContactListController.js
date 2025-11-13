({
    doInit : function(component, event, helper){
        //use the ContactListHelper to load contacts
        helper.loadContacts(component);
    },
    handleFilterChange : function(component, event, helper){
        //use the filterContacts function from the helper
        helper.filterContacts(component);
    },
    addContact : function(component, event, helper){
        //using the v.something syntax to get and set attribute values
        var contacts = component.get("v.contacts");
        var filtered = component.get("v.filteredContacts");
        var name = component.get("v.newContactName");
        var email = component.get("v.newContactEmail");
        if(name){
            // create a plain object with three properties
            var newContact = {Id: Date.now().toString(), Name: name, Email: email};
            //Adds the new contact object to two arrays
            contacts.push(newContact);
            filtered.push(newContact);
            //Updates the Aura component’s attributes:
            component.set("v.contacts", contacts);
            component.set("v.filteredContacts", filtered);
            component.set("v.newContactName", "");
            component.set("newContactEmail","");
        }
    }
})