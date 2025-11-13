public class MethodOverLoadingDemo {
    
//method overloading is when you have several methods with the same name, but different input types
//the class is able to detect which method to execute depening on the inputs when called.
    
    public static void addition(integer a, integer b){
        //some logic
    }
    public static void addition(integer a, integer b, integer c){
        //some logic
    }
    public static void addition(string a, string b){
        //some logic
    }
    
}

/*
MethodOverLoadingDemo.addition(1, 2); //will execute the first method
MethodOverLoadingDemo.addition(3, 4, 5); //will execute the second method
MethodOverLoadingDemo.addition('apa', 'ödla'); //will execute the third method
 */