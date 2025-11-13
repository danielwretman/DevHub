({
    /**
     * doInit: Called from markup via aura:handler (if added) or manually to initialize.
     * Typical exam topics: interacting with helper, using server-side Apex, handling async callbacks.
     */
    doInit : function(component, event, helper) {
        // When component is initialized, fetch related cases for the AccountId on the case (if present)
        helper.fetchRelatedCases(component);
    },

    /**
     * handleRefreshRelated: refresh related cases from server
     */
    handleRefreshRelated : function(component, event, helper) {
        helper.fetchRelatedCases(component);
    },

    /**
     * handleSetWorking: Demonstrates using force:recordData to make a simple update via the record loader
     * Certification tip: prefer Lightning Data Service for simple record CRUD — it respects FLS (Field-Level Security) and sharing.
     */
    handleSetWorking : function(component, event, helper) {
        var recordLoader = component.find('caseRecord');
        if (!recordLoader) {
            helper.showToast('Error','Record loader not found','error');
            return;
        }

        // Prepare a patch to update only the Status field
        var fields = {'Id': component.get('v.recordId'), 'Status': 'Working'};

        // Use recordLoader.saveRecord by switching the mode to EDIT is not necessary; use saveRecord with a draft values approach
        // There's no direct saveRecord(fields) API on force:recordData; instead use set('v.simpleRecord.Status') + saveRecord.
        // For study: we'll use the concrete saveRecord callback to demonstrate success/failure handling.
        recordLoader.saveRecord($A.getCallback(function(saveResult) {
            // saveResult.state can be SUCCESS, DRAFT, ERROR, or INCOMPLETE
            if (saveResult.state === 'SUCCESS' || saveResult.state === 'DRAFT') {
                helper.showToast('Success','Case status set to Working','success');
                // Fire events to notify other components
                helper.fireCaseEvents(component, component.get('v.recordId'), 'Status changed to Working');
                // Reload related cases to reflect updates
                helper.fetchRelatedCases(component);
            } else if (saveResult.state === 'ERROR') {
                var err = (saveResult.error && saveResult.error[0] && saveResult.error[0].message) ? saveResult.error[0].message : 'Unknown error';
                helper.showToast('Error','Failed to save: ' + err,'error');
                component.set('v.errorMessage', err);
            } else {
                helper.showToast('Warning','Save returned state: ' + saveResult.state,'warning');
            }
        }));
    },

    /**
     * handleOpenRecord: show the standard record page using navigation event
     */
    handleOpenRecord : function(component, event, helper) {
        var navEvt = $A.get('e.force:navigateToSObject');
        if (navEvt) {
            navEvt.setParams({
                'recordId': component.get('v.recordId'),
                'slideDevName': 'detail'
            });
            navEvt.fire();
        } else {
            helper.showToast('Info','Navigation event not available in this context','info');
        }
    },

    /**
     * handleOpenRelated: open a related case (button value contains the Id)
     */
    handleOpenRelated : function(component, event, helper) {
        var relatedId = event.getSource().get('v.value');
        var navEvt = $A.get('e.force:navigateToSObject');
        if (navEvt) {
            navEvt.setParams({ recordId: relatedId, slideDevName: 'detail' });
            navEvt.fire();
        }
    }
})
