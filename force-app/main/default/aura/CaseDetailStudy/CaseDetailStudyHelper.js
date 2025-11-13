({
    /**
     * fetchRelatedCases: calls Apex to retrieve recent cases for the same Account as the current case
     * Exam notes: use @AuraEnabled(cacheable=true) on Apex read methods to improve performance.
     */
    fetchRelatedCases : function(component) {
        var recordId = component.get('v.recordId');
        if (!recordId) return;

        component.set('v.isLoading', true);
        component.set('v.errorMessage', null);

        // Get the AccountId from the loaded record (force:recordData targetFields ensures FLS)
        var caseFields = component.get('v.caseFields') || {};
        var accountId = caseFields.AccountId;
        if (!accountId) {
            component.set('v.relatedCases', []);
            component.set('v.isLoading', false);
            return;
        }

        var action = component.get('c.getRelatedCases'); //actuall call to the apex method
        action.setParams({ accountId: accountId });
        action.setCallback(this, function(response) {
            var state = response.getState();
            if (state === 'SUCCESS') {
                var results = response.getReturnValue();
                // Simple transformation: format date strings for display
                results.forEach(function(r) {
                    if (r.CreatedDate) r.CreatedDate = new Date(r.CreatedDate).toLocaleString();
                });
                component.set('v.relatedCases', results);
            } else if (state === 'ERROR') {
                var errs = response.getError();
                var message = (errs && errs[0] && errs[0].message) ? errs[0].message : 'Unknown error';
                component.set('v.errorMessage', message);
                this.showToast('Error', message, 'error');
            }
            component.set('v.isLoading', false);
        });
        $A.enqueueAction(action);
    },

    /**
     * fireCaseEvents: demonstrates both component and application events
     * - component event: useful for notifying a parent component
     * - application event: useful for global notification across the app
     */
    fireCaseEvents : function(component, caseId, message) {
        // Component event (must be declared in markup as <e:CaseLocalUpdateEvent/>) - here we create and fire it
        var compEvent = $A.get('e.c:CaseLocalUpdateEvent');
        if (compEvent) {
            compEvent.setParams({ 'caseId' : caseId });
            compEvent.fire();
        }

        // Application event
        var appEvent = $A.get('e.c:CaseAppEvent');
        if (appEvent) {
            appEvent.setParams({ 'caseId' : caseId, 'message' : message });
            appEvent.fire();
        }
    },

    /**
     * showToast: wrapper to show a user-friendly toast. Certification tip: use force:showToast in Lightning Experience.
     */
    showToast : function(title, message, type) {
        var toast = $A.get('e.force:showToast');
        if (toast) {
            toast.setParams({
                'title': title,
                'message': message,
                'type': type || 'info'
            });
            toast.fire();
        } else {
            // Fallback: simple alert (not recommended in production)
            console.log(title + ': ' + message);
        }
    }
})
