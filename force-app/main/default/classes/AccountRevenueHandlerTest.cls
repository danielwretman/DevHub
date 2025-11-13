/**
 * This class contains unit tests for validating the behavior of Apex classes
 * and triggers.
 *
 * Unit tests are class methods that verify whether a particular piece
 * of code is working properly. Unit test methods take no arguments,
 * commit no data to the database, and are flagged with the testMethod
 * keyword in the method definition.
 *
 * All test methods in an org are executed whenever Apex code is deployed
 * to a production org to confirm correctness, ensure code
 * coverage, and prevent regressions. All Apex classes are
 * required to have at least 75% code coverage in order to be deployed
 * to a production org. In addition, all triggers must have some code coverage.
 * 
 * The @isTest class annotation indicates this class only contains test
 * methods. Classes defined with the @isTest annotation do not count against
 * the org size limit for all Apex scripts.
 *
 * See the Apex Language Reference for more information about Testing and Code Coverage.
 */
@isTest
private class AccountRevenueHandlerTest {

    @isTest
    static void testRevenueChangeUpdateDescrioption() {
        
        Account acc = new Account(Name = 'Test Account', AnnualRevenue = 100000);
        insert acc;

        acc.AnnualRevenue = 200000;
        update acc; 

        Account updatedAcc = [SELECT Id, Name, AnnualRevenue, Description FROM Account WHERE Id = :acc.Id];
        System.assert(updatedAcc.Description != null, 'Description should be updated'); 
        System.assert(updatedAcc.Description.contains('Annual Revenue was updated'), 'Description should mention revenue update');
    }

    static void testNoDescriptionUpdateWhenRevenueDoesNotChange() {

        Account acc = new Account(Name = 'No Change Account', AnnualRevenue = 10000);
        insert acc;

        acc.Name = 'No Change Account Updated';
        update acc;

        Account updatedAcc = [SELECT Id, Name, AnnualRevenue, Description FROM Account WHERE Id = :acc.Id];
        System.assertEquals(null, updatedAcc.Description, 'Description should not be updated when revenue does not change');
    }
}