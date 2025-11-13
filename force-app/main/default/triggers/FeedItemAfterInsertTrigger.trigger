trigger FeedItemAfterInsertTrigger on FeedItem (after insert) {

    FeedItemTriggerHandler handler = new FeedItemTriggerHandler();
    handler.updateCaseOnFeedItem(Trigger.new, Trigger.oldMap);

}