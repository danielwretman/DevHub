trigger AccountAfterUpdate on Account (after update) {
    if(!AccountRevenueHandlerTriggerHelper.hasAlreadyRun){
        AccountRevenueHandlerTriggerHelper.hasAlreadyRun = true;
        AccountRevenueHandler handler = new AccountRevenueHandler(Trigger.oldMap, Trigger.new);
        handler.findRevenueChanges();
        handler.processChanges();
    }
}