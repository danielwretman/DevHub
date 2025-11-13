({
    loadContacts : function(component) {
        //calls the Apex controller method named getContacts, retrieves the list of contacts, and sets the component attributes
        var action = component.get("c.getContacts");
        action.setCallback(this, function(response) {
            var state = response.getState();
            if(state === "SUCCESS") {
                component.set("v.contacts", response.getReturnValue());
                component.set("v.filteredContacts", response.getReturnValue());
            }
        });
        $A.enqueueAction(action);
    },

    filterContacts : function(component) {
        var filterText = component.get("v.filterText").toLowerCase();
        //Retrieves the full list of contacts (previously loaded, e.g., from Apex)
        var contacts = component.get("v.contacts");

        //If the filter text is empty, set filteredContacts to the full list and exit.
        if(!filterText) {
            component.set("v.filteredContacts", contacts);
            return;
        }

        
        var filtered = contacts.filter(function(c) {
            return c.Name && c.Name.toLowerCase().includes(filterText);
        });
        //Updates the component’s filteredContacts attribute with the filtered list.
        component.set("v.filteredContacts", filtered);
    }
})