public class HelperDemo {
    
    public string name; 
    public integer age;
    public static string schoolName; //since this is a static one, it keep the last value added when invoked
    
    public void display(){
        system.debug('teacher name '+name);
        system.debug('teacher age '+age);
        system.debug('schoolName '+schoolName);
    }
    
    public static void calculate(Integer a, Integer b){
        Integer sum = a+b;
        system.debug('result: '+sum);
    }
}

/*
HelperDemo teacher1 = new HelperDemo(); //creating an object of the class
teacher1.name = ‘roslyn’;
teacher1.age = 25;
Teacher.schoolName = ‘broskolan’; 	//note this is setting the static variable, one does not refer to 	
									//the object instance but directly to the class variable
									//
							
HelperDemo teacher2 = new HelperDemo();
teacher2.name = ‘arne’;
teacher2.age = 25;
Teacher.schoolName = ‘UBG’; //overwritning the previous value broskolan
teacher1.display();
teacher2.display();  //both teacher1 and teacher2 will have UBG as schoolname, since the
					//static variable was set on the class and not on the object instance.
					//
					//
HelperDemo.calculate(2,3);  //calling the HelperDemo class and method calculate without creating an object. this is 
							//typically done for helper methods or util methods where a task should be performed for
							//another class object.
					*/