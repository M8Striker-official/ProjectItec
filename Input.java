import java.util.Scanner;

public class Input {
  public static void main(String[] args) {
    Scanner scanner = new Scanner(System.in);
    
    System.out.print("Enter your name: ");
    String userName = scanner.nextLine();

    System.out.println("Username is: " + userName);
  }
}