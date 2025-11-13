public with sharing class AccountRevenueHandler {
   
    //class variables
    private List<Account> changedAccounts;
    private Set<id> accountIds;
    private Map<Id, Account> oldAccountMap;
   
    //constructor
    public AccountRevenueHandler(Map<Id, Account> oldMap, List<Account> newList) {

        this.changedAccounts = new List<Account>();
        this.accountIds = new Set<Id>();
        this.oldAccountMap = oldMap != null ? oldMap : new Map<id, Account>(); //conditional operator assignment. variable = (condition) ? valueIfTrue : valueIfFalse;
        for (Account acc : newList){
            accountIds.add(acc.Id);
        }
    }

    //method to find changed revenues
   public void findRevenueChanges(){
    for(Account acc : [SELECT Id, Name, AnnualRevenue, Description FROM Account WHERE Id IN :accountIds]){
        Account oldAcc = oldAccountMap.get(acc.Id);
        if(oldAcc != null && acc.AnnualRevenue != oldAcc.AnnualRevenue){
            acc.Description = 'Annual Revenue was updated from ' + oldAcc.AnnualRevenue + ' to ' + acc.AnnualRevenue ;
            System.debug('Adding Account to changedAccounts: ' + acc.Id);
            changedAccounts.add(acc);
        }
    }
}

    //method to update accounts and log changes
    public void processChanges(){

        if(!changedAccounts.isEmpty()){
            Database.SaveResult[] results = Database.update(changedAccounts, false);

            for(Database.SaveResult dr : results){
                if(!dr.isSuccess()){
                    for(Database.Error err : dr.getErrors()){
                        system.debug('insert error: '+err.getMessage());
                    }
                }
            }    
        }
    }
}