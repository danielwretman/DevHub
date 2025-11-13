trigger ContactTrigger on Contact (before insert) {
    ContactTriggerHelper.validateContactOnCreate(trigger.new);
}