public class CollectionTypes {
	
    public void listCollection(){
        
        List<String>	theList = new List<String>(); //define a string list, can be any primitive type
        
        theList.add('äpple');
        theList.add('päron');
        theList.add('banan');
        
        system.debug('display the List: '+theList);
        system.debug('display the List: '+theList[1]);
        
    }
    
    public void setCollection(){
        
        Set<Integer> theSet = new Set<Integer>();
        
        theSet.add(10);
        theSet.add(20);
        theSet.add(30);
        theSet.add(10); //this will be ignored, a set will only keep unique entries
        
        system.debug('display the Set: '+theSet); //a set is unordered, so no index to use to fetch a specific value
        
    }
    
    public void mapCollection(){
        
        Map<String,String> theMap = new Map<String,String>(); //the dataTypes can be any of the standards like string, integer, decimal etc
        														//the first dataType is the key used to fetch a value, the second contains the actual value
        														
        theMap.put('volvo','svensk');
        theMap.put('bmw','tysk');
        theMap.put('ford','usa');
        
        system.debug('display the Map: '+theMap);
        											
    }
}