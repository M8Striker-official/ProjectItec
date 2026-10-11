import java.util.Scanner;

public class hightolow {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        int x;
        int numbers = 5;
        int lowest = 0;
        int highest = 0;

        System.out.println("Enter 5 numbers:");
        for (x = 0; x < numbers; x++) {
            System.out.print("Number " + (x+1) + ": ");
            int num = input.nextInt();
            if (x == 0) {
                lowest = num;
                highest = num;
            }
            if (num > highest) {
                highest = num;
            }
            if (num < lowest) {
                lowest = num;
            }
        
        }

        System.out.println("Lowest: " + lowest);
        System.out.println("Highest: " + highest);

    }
}
