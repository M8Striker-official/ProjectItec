import java.util.Scanner;

public class MultiTable {
    public static void main (String[] args) {
        Scanner input = new Scanner(System.in);
        int x;
        int row;
        int y;
        int column;

        System.out.print("Enter a Number of Rows: ");
        row = input.nextInt();
        System.out.print("Enter a Number of Columns: ");
        column = input.nextInt();

        for (x = 1; x <= row; x++) {
            for (y = 1; y <= column; y++) {
                int result = x*y;
                System.out.printf(result+ "\t");
            }
            System.out.println(" ");
        }
        System.out.println("Done");
    }
}
