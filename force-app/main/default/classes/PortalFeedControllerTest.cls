@isTest
private class PortalFeedControllerTest {
    @isTest static void testCreateAndGetTextFeedPosts() {
        // Create a parent record - use Account as example
        Account a = new Account(Name='Test Account for Feed');
        insert a;

        // Run as a standard user context
        Test.startTest();
        FeedItem created = PortalFeedController.createTextFeedPost(a.Id, 'Hello from test');
        Test.stopTest();

        System.assertNotEquals(null, created);
        System.assertEquals('Hello from test', created.Body);

        // Query via controller
        List<FeedItem> items = PortalFeedController.getTextFeedPosts(a.Id);
        System.assert(items.size() >= 1);
        Boolean found = false;
        for (FeedItem fi : items) {
            if (fi.Id == created.Id) {
                found = true;
                System.assertEquals('Hello from test', fi.Body);
            }
        }
        System.assert(found, 'Created feed item should be returned by getTextFeedPosts');
    }
}
