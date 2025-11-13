public class DataBaseClassDemo {
    public static void insertDB(List<String> names){
        
        List<Account> theAccounts = new List<Account>();
        
        for(String name : names){
            theAccounts.add(new Account(Name = name));
        }
        theAccounts.add(new Account(Name = ''));
        
        Database.SaveResult[] results = DataBase.insert(theAccounts, false);
        
        for(database.saveResult dr : results ){
            if(!dr.isSuccess()){
                for(database.error err : dr.getErrors()){
                    system.debug('insert error: '+err.getMessage());
                    
                }
            }
            if(dr.isSuccess()){
                System.debug('successfully inserted account: '+dr.getId());
            }
        } 
    }
}

/*
list<String> acc = new list<String>();
acc.add('apan');
acc.add('åsnan');

DataBaseClassDemo.insertDB(acc);
*/