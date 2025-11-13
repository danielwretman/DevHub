trigger CaseAfterUpdateTrigger on Case (after update,after insert) {

    CaseTriggerHandler.notifyManagerOnHighPriority(trigger.new, trigger.oldMap);
}