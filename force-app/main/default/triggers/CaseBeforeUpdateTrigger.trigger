trigger CaseBeforeUpdateTrigger on Case (before insert) {

    CaseTriggerHandler.caseIsClosedTasks(trigger.new);
}