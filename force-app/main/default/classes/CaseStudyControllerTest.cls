@isTest
private class CaseStudyControllerTest {
    @isTest static void testGetRelatedCasesAndUpdate() {
        // Create test data
        Account a = new Account(Name='CaseStudy Test Account');
        insert a;

        Case c1 = new Case(Subject='First case', Status='New', Priority='Medium', AccountId = a.Id);
        Case c2 = new Case(Subject='Second case', Status='New', Priority='Low', AccountId = a.Id);
        insert new List<Case>{c1, c2};

        // Test cacheable read
        Test.startTest();
        List<Case> related = CaseStudyController.getRelatedCases(a.Id);
        Test.stopTest();

        System.assertNotEquals(0, related.size(), 'Should return related cases');

        // Test update method
        Case toUpdate = related[0];
        Test.startTest();
        Case updated = CaseStudyController.updateCaseStatus(toUpdate.Id, 'Working');
        Test.stopTest();

        System.assertEquals('Working', updated.Status);
    }
}
