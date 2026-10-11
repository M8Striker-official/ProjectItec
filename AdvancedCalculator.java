import java.util.Scanner;

public class AdvancedCalculator {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        
        double num1, num2, result = 0;
        char operator;
        char choice;
        
        System.out.println("==============================");
        System.out.println("     SIMPLE CALCULATOR       ");
        System.out.println("==============================");
        
        do {
            System.out.print("\nEnter first number: ");
            num1 = scanner.nextDouble();

            System.out.print("Enter operator (+, -, *, /, %): ");
            operator = scanner.next().charAt(0);

            System.out.print("Enter second number: ");
            num2 = scanner.nextDouble();

            boolean validOperation = true;
            
            switch (operator) {
                case '+':
                    result = num1 + num2;
                    break;
                    
                case '-':
                    result = num1 - num2;
                    break;
                    
                case '*':
                    result = num1 * num2;
                    break;
                    
                case '/':
                    if (num2 != 0) {
                        result = num1 / num2;
                    } else {
                        System.out.println("\nERROR: Cannot divide by zero!");
                        validOperation = false;
                    }
                    break;
                    
                case '%':
                    if (num2 != 0) {
                        result = num1 % num2;
                    } else {
                        System.out.println("\nERROR: Cannot calculate modulus by zero!");
                        validOperation = false;
                    }
                    break;
                    
                default:
                    System.out.println("\nERROR: Invalid operator!");
                    validOperation = false;
            }

            if (validOperation) {
                System.out.println("\n==============================");
                System.out.println("RESULT: " + num1 + " " + operator + " " + num2 + " = " + result);
                System.out.println("==============================");
            }

            System.out.print("\nDo you want to perform another calculation? (y/n): ");
            choice = scanner.next().charAt(0);
            
        } while (choice == 'y' || choice == 'Y');

        System.out.println("\n==============================");
        System.out.println("   Thank you for using the");
        System.out.println("      Simple Calculator!");
        System.out.println("         Goodbye!");
        System.out.println("==============================");
        
        scanner.close();
    }
}