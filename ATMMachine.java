import java.util.Scanner;

public class ATMMachine {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        
        double balance = 1000.00;
        int choice;
        
        System.out.println("=== WELCOME TO JAVA ATM ===");
        
        do {
            // Display menu
            System.out.println("\n=== ATM MENU ===");
            System.out.println("1. Check Balance");
            System.out.println("2. Deposit Money");
            System.out.println("3. Withdraw Money");
            System.out.println("4. Exit");
            System.out.print("Enter your choice (1-4): ");
            
            choice = scanner.nextInt();
            
            switch (choice) {
                case 1:  // Check Balance
                    System.out.printf("Your current balance is: $%.2f\n", balance);
                    break;
                    
                case 2:  // Deposit Money
                    System.out.print("Enter amount to deposit: $");
                    double deposit = scanner.nextDouble();
                    
                    if (deposit > 0) {
                        balance += deposit;
                        System.out.printf("Successfully deposited: $%.2f\n", deposit);
                        System.out.printf("New balance: $%.2f\n", balance);
                    } else {
                        System.out.println("Invalid amount! Please enter a positive amount.");
                    }
                    break;
                    
                case 3:  // Withdraw Money
                    System.out.print("Enter amount to withdraw: $");
                    double withdraw = scanner.nextDouble();
                    
                    if (withdraw > 0) {
                        if (withdraw <= balance) {
                            balance -= withdraw;
                            System.out.printf("Successfully withdrew: $%.2f\n", withdraw);
                            System.out.printf("Remaining balance: $%.2f\n", balance);
                        } else {
                            System.out.println("Insufficient funds!");
                            System.out.printf("Your balance is: $%.2f\n", balance);
                        }
                    } else {
                        System.out.println("Invalid amount! Please enter a positive amount.");
                    }
                    break;
                    
                case 4:  // Exit
                    System.out.println("Thank you for using Java ATM!");
                    System.out.println("Have a great day!");
                    break;
                    
                default:  // Invalid choice
                    System.out.println("Invalid choice! Please enter a number between 1 and 4.");
            }
            
        } while (choice != 4);
        
        scanner.close();
    }
}