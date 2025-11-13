public with sharing class SchemaSObjectUtility {

    //list all objects in the org
    public static List<String> getAllObjectApiNames(){
        Map<String, Schema.SObjectType> globalMap = Schema.getGlobalDescribe();
        List<String> answer = new List<String>();
        answer.addAll(globalMap.keyset());
        return answer;
    }

    //list all fields in an object
    public Static List<String> getAllFieldApiNames(String objectApiName){

        Map<String, Schema.SObjectField> fields = Schema.getGlobalDescribe().get(objectApiName).getDescribe().fields.getMap();
        List<String> answer = new List<String>();
        answer.addAll(fields.keySet());
        return answer;
    }

    //fetch records dynamically with fields of choise
    public static List<SObject> getRecords(String objectApiName, List<String> fieldApiNames, Integer limitSize){    
        
        String fieldList = String.join(fieldApiNames, ',');
        String query = 'SELECT ' + fieldList + ' FROM ' + objectApiName + ' LIMIT ' + limitSize;
        return Database.query(query);
    }

    //update a field on a record dynamically
    public static void updateFieldValue(String objectApiName, Id recordId, String fieldApiName, Object value){

        Schema.SObjectType objType = Schema.getGlobalDescribe().get(objectApiName);
        SObject record = objType.newSObject();
        record.put('Id',recordId);
        record.put(fieldApiName, value);
        update record;
    }
}